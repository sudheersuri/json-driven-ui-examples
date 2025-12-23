import { NextResponse } from "next/server";

const BASE_URL = "http://192.168.2.17:3000";

export async function GET() {
  const stackLayout = {
    type: "stack",
    initialRouteName: "Welcome",
    screens: [
      {
        name: "Welcome",
        options: {
          headerShown: false,
        },
        styles: {
          backgroundColor: "#fff",
          justifyContent: "center",
          alignItems: "center",
          flex: 1,
        },
        components: [
          {
            type: "Text",
            props: {
              variant: "headlineLarge",
            },
            content: "Hello World App",
          },
          {
            type: "Button",
            props: {
              mode: "contained",
            },
            content: "Get Started",
            navigateTo: "Home",
          },
        ],
      },
      {
        name: "Home",
        options: {
          title: "Main Menu",
        },
        styles: {
          padding: 20,
          flex: 1,
        },
        components: [
          {
            type: "Button",
            props: {
              mode: "contained",
            },
            content: "View News Feed",
            navigateTo: "Feed",
            styles: {
              marginBottom: 10,
            },
          },
          {
            type: "Button",
            props: {
              mode: "contained",
            },
            content: "User Directory",
            navigateTo: "Directory",
            styles: {
              marginBottom: 10,
            },
          },
          {
            type: "Button",
            props: {
              mode: "contained",
            },
            content: "Test Button",
            navigateTo: "NewPage",
          },
        ],
      },
      {
        name: "Feed",
        options: {
          title: "Latest Posts",
        },
        components: [
          {
            type: "List",
            props: {
              url: "https://jsonplaceholder.typicode.com/posts?_limit=15",
              icon: "text-box-outline",
            },
          },
        ],
      },
      {
        name: "Directory",
        options: {
          title: "Members",
        },
        components: [
          {
            type: "List",
            props: {
              url: "https://jsonplaceholder.typicode.com/users?_limit=15",
              icon: "account-circle",
            },
          },
        ],
      },
      {
        name: "NewPage",
        options: {
          title: "New Page",
        },
        components: [
          {
            type: "List",
            props: {
              url: "https://jsonplaceholder.typicode.com/users?_limit=3",
              icon: "account-circle",
            },
          },
        ],
      },
    ],
  };

  return NextResponse.json(stackLayout);
}
