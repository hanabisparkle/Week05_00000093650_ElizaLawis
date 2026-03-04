import { Link, useLocalSearchParams } from "expo-router";
import { Button, Text, View} from "react-native";
import UserAvatar from "./avatar";

export default function home() {
    const { userName } = useLocalSearchParams<{userName: string}>();
    const { userPhoto } = useLocalSearchParams<{userPhoto: string}>();
    const { userEmail } = useLocalSearchParams<{userEmail: string}>();
    
    return(
        <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
            <UserAvatar
                photo={userPhoto}
            >
            </UserAvatar>
            <Text>{userName}&apos;s Profile</Text>
            <Text>{userEmail}</Text>
            
            <Link href="/home">
                <Button 
                    title="Go to Home Screen"
                />
            </Link>
        </View>
    );
} 