import * as React from 'react';
import { Avatar, Card, IconButton } from 'react-native-paper';
import styles from "./AppStyles";
import { Link } from "expo-router";
import {TouchableOpacity} from "react-native";

interface personData{
  name: string, 
  email: string, 
  photo: string
}

const PersonCard = (
  {
    name, email, photo
  }: personData
) => (
  <>
    <Link href={{
      pathname: "/profile",
      params: { userName: name, userPhoto: photo, userEmail: email}
    }} push asChild>
      <TouchableOpacity>
        <Card.Title
          title={name}
          subtitle={email}
          titleStyle={styles.nameText}
          subtitleStyle={styles.emailText}
          left={(props) => <Avatar.Image {...props} 
            style={{backgroundColor: "yellow"}}
            source={{uri : photo}} />
          }
        />
      </TouchableOpacity>
    </Link>
  </>
);

export default PersonCard;