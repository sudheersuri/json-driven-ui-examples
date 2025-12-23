import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import { 
  Text, Button, List, Divider, Card, IconButton, 
  Portal, Modal, Provider 
} from 'react-native-paper'; 
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useLayoutStore } from './store';

const Stack = createStackNavigator();

const DynamicList = ({ url, icon }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [url]);

  if (loading) return <ActivityIndicator style={{ marginTop: 20 }} />;

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      ItemSeparatorComponent={() => <Divider />}
      renderItem={({ item }) => (
        <List.Item
          title={item.title || item.name}
          description={item.body || item.email}
          left={(props) => <List.Icon {...props} icon={icon} />}
        />
      )}
    />
  );
};

const ComponentRegistry = { View, Text, Button, Card, List: DynamicList };

const RenderDynamicComponent = (config, index, navigation) => {
  const SelectedComponent = ComponentRegistry[config.type];
  if (!SelectedComponent) return null;

  return (
    <SelectedComponent
      key={index}
      {...config.props}
      style={config.styles}
      onPress={() => config.navigateTo && navigation.navigate(config.navigateTo)}>
      {config.content}
      {config.components?.map((c, i) => RenderDynamicComponent(c, i, navigation))}
    </SelectedComponent>
  );
};

const DynamicScreen = ({ route, navigation }) => {
  const { styles, components } = route.params;
  return (
    <View style={[{ flex: 1 }, styles]}>
      {components?.map((config, index) => RenderDynamicComponent(config, index, navigation))}
    </View>
  );
};

export default function App() {
  const { layoutData, loading, fetchLayout } = useLayoutStore();
  const [visible, setVisible] = useState(false); 

  useEffect(() => {
    fetchLayout();
  }, []);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const handleUpdate = () => {
    hideModal();
    fetchLayout();
  };

  if (loading || !layoutData)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );

  return (
    <Provider>
      <NavigationContainer>
        <Stack.Navigator>
          {layoutData.screens.map((screen) => (
            <Stack.Screen
              key={screen.name}
              name={screen.name}
              component={DynamicScreen}
              initialParams={{ components: screen.components, styles: screen.styles }}
              options={{
                ...screen.options,
                headerRight: screen.options?.headerShown !== false ? () => (
                  <IconButton
                    icon="download-network-outline"
                    size={24}
                    onPress={showModal} // Trigger confirmation
                  />
                ) : undefined,
              }}
            />
          ))}
        </Stack.Navigator>

        <Portal>
          <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={styles.modal}>
            <Text variant="titleLarge">Update app?</Text>
            <Text style={{ marginVertical: 15 }}>
              If any updates are available, they will be downloaded and app will be refreshed. do you want to proceed?
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
              <Button onPress={hideModal} style={{ marginRight: 10 }}>Cancel</Button>
              <Button mode="contained" onPress={handleUpdate}>Update Now</Button>
            </View>
          </Modal>
        </Portal>
      </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modal: { backgroundColor: 'white', padding: 20, margin: 20, borderRadius: 8 },
});