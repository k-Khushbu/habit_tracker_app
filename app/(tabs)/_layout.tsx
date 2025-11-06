import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#f5f5f5" },
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: "#f5f5f5",
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: "#6200ee",
        tabBarInactiveTintColor: "#666666",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Today's Habits",
          tabBarIcon: ({ size, color, focused }) => (
            // return focused ? (
            //   <FontAwesome5 name="home" size={24} color={color} />
            // ) : (
            //   <AntDesign name="home" size={24} color={color} />
            // );
            <MaterialCommunityIcons
              name="calendar-today"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="streaks"
        options={{
          title: "Streaks",
          tabBarIcon: ({ size, color, focused }) => (
            // return focused ? (
            //   <FontAwesome5 name="home" size={24} color={color} />
            // ) : (
            //   <AntDesign name="home" size={24} color={color} />
            // );
            <MaterialCommunityIcons
              name="chart-line"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="addHabit"
        options={{
          title: "Add Habit",
          tabBarIcon: ({ size, color, focused }) => (
            // return focused ? (
            //   <FontAwesome5 name="home" size={24} color={color} />
            // ) : (
            //   <AntDesign name="home" size={24} color={color} />
            // );
            <MaterialCommunityIcons
              name="plus-circle"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
