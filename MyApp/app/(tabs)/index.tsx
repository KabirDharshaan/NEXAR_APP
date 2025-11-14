

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../pages/Home";
import Manager_Login from "../pages/Manager/Manager_Login";
import Employee_Login from "../pages/Employee/Employee_Login";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#0f4c75",
          tabBarInactiveTintColor: "gray",
          tabBarStyle: { backgroundColor: "#fff", height: 60 },
        }}
      >
        {/* HOME TAB */}
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />

        {/* MANAGER LOGIN TAB */}
        <Tab.Screen
          name="Manager"
          component={Manager_Login}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="briefcase-outline" size={size} color={color} />
            ),
            title: "Manager Login",
          }}
        />

        {/* EMPLOYEE LOGIN TAB */}
        <Tab.Screen
          name="Employee"
          component={Employee_Login}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
            title: "Employee Login",
          }}
        />
      </Tab.Navigator>
  
  );
}



