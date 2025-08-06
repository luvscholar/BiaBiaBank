import { Stack } from "expo-router";

export default function RootLayout() {
  return(
    <Stack initialRouteName="login">
      <Stack.Screen name="login" options={{title: 'Login'}} />
      <Stack.Screen name="index" options={{title:'Home'}} />
      <Stack.Screen name="transferScreen" options={{title:'Transfer'}}/>
      <Stack.Screen name="BuyAirtime" options={{title: 'Buy Airtime'}}/>
    </Stack>

  );
}
