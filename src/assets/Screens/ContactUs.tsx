import { StyleSheet, View,Text } from 'react-native';
import React from 'react';
import UserAvater from '../../components/UserAvater';
import BackButton from '../../components/BackButton';
import { s,vs } from 'react-native-size-matters';
import SocialSection from '../../components/SocialSection';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Feather from '@expo/vector-icons/Feather';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';

const ContactUs = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BackButton />
        <UserAvater />
      </View>

      <Text style={styles.title}>Contact Us</Text>
      <View style={styles.socialContainer}>
        <Text style={styles.socialTitle}>Social Media Platforms</Text>
      </View>
      <SocialSection icons={<FontAwesome name="whatsapp" size={24} color="#178AD9" />} title={'WhatsApp'}/>
      <SocialSection icons={<Feather name="facebook" size={24} color="#178AD9" />} title={'Facebook'}/>
      <SocialSection icons={<AntDesign name="x" size={24} color="#178AD9" />} title={'X'}/>
      <SocialSection icons={<FontAwesome5 name="tiktok" size={24} color="#178AD9" />} title={'TikTok'}/>
      <SocialSection icons={<Entypo name="instagram" size={24} color="#178AD9" />} title={'Instagram'}/>
    </View>
  );
};

export default ContactUs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: s(50), // spacing from top (status bar)
    paddingHorizontal: s(16),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', // aligns both vertically in center
  },
  socialContainer:{
    borderRadius:s(14),
    paddingHorizontal:s(18),
    paddingVertical:vs(15),
    marginTop:vs(22),
    color:'#000'
  },
  socialTitle:{
    fontSize:s(16),
    fontWeight:'bold',
    color:'#000',
  },
  title:{
    fontSize:s(30),
    fontWeight:'bold',
    marginTop:vs(20),
    marginStart:s(19)
  }
});
