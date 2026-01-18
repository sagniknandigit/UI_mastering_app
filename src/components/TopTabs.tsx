import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { s, vs } from 'react-native-size-matters';

const tabsArr = ['Live', 'Recorded'];

const Active_bg = '#755633';
const active_text = '#FFFFFF';
const inactive_text = '#2C2016';

const TopTabs = () => {
  const [activeTab, setActiveTab] = useState('Live');

  return (
    <View style={styles.container}>
      {tabsArr.map((tabName) => (
        <TouchableOpacity
          key={tabName}
          style={[
            styles.tabButton,
            activeTab === tabName && { backgroundColor: Active_bg },
          ]}
          onPress={() => setActiveTab(tabName)}
        >
          <Text style={{ color: activeTab === tabName ? active_text : inactive_text }}>
            {tabName}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TopTabs;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F5F4',
    borderRadius: s(12),
    height: vs(48),
    flexDirection: 'row',
    alignItems: 'center',
    padding: s(4),
  },
  tabButton: {
    height: vs(32),
    flex: 1,
    borderRadius: s(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
