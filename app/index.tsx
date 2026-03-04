import { Stack } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import userData from "./data.json";
import styles from "./AppStyles";
import PersonCard from "./PersonCard";
import { Link } from "expo-router";


export default function Index() {
  return (
    <>
        <Stack.Screen options={{title: "Welcome"}} />
      <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
        <Link href="/home">GO TO NAVIGATION LIST</Link>
      </View>
    </>
  );
}


