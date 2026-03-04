import * as React from 'react';
import { Avatar } from 'react-native-paper';

interface personData{
  photo: string
}

const UserAvatar = ( { photo }: personData
) => (
  <Avatar.Image size={100} 
    style={{backgroundColor: "yellow"}}
    source={{uri : photo}}/>
);

export default UserAvatar;