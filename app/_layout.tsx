import { Stack } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{
          title: "POKEDEX",
          headerBackground: () => (
            <LinearGradient
              colors={["#2A7B9B", "#57C785", "#EDDD53"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ flex: 1 }}
            />
          ),
          headerTintColor: "#000",      
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 28,
            fontFamily:"Press Start 2P, system-ui"
          },
        }}
      />
      <Stack.Screen 
        name="details"
        options={{
          title: "Details",
          headerBackButtonDisplayMode: "minimal",
          presentation: "formSheet",
          headerBackground: () => (
            <LinearGradient
              colors={["#093b10", "#9c39b3", "#a19014"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ flex: 1 }}
            />
          ),
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 20,
          },  
          sheetAllowedDetents: [0.3, 0.5, 0.9],
          sheetGrabberVisible: true, 
        }}
      />
    </Stack>
  )
}
