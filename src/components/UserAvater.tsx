import { StyleSheet, Image } from 'react-native';
import React from 'react';
import { s } from 'react-native-size-matters';

const UserAvater = () => {
  return (
    <Image
      source={{
        uri: 'https://imgs.search.brave.com/3CmTXV58G_o0Aq8hRWSb-uGJ_7NcTzIJNSb5W9faUSE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/Z2FyZmllbGQtZnJv/bS1yZ2FyZmllbGQt/aWNvbi1yZWRyYXct/djAtMmZoamtwbGxw/NjdjMS5wbmc_d2lk/dGg9NjQwJmNyb3A9/c21hcnQmYXV0bz13/ZWJwJnM9MWRjNTg0/ODQ3NmRlOWZiOGI1/NGI5MzkwZjg2NWYw/ODA3ZTgzODE3NA',
      }}
      style={styles.avatar}
    />
  );
};

export default UserAvater;

const styles = StyleSheet.create({
  avatar: {
    width: s(40),
    height: s(40),
    borderRadius: s(20),
  },
});
