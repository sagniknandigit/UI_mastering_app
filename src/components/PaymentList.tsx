import { StyleSheet, View } from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";
import {
  CashIcon,
  MasterCardIcon,
  PaypalIcon,
  VisaIcon,
} from "../assets/SendIcon";
import PayMethodCard from "./PayMethodCard";

const paymentMethods = [
  { label: "Cash", icon: <CashIcon /> },
  { label: "Visa", icon: <VisaIcon /> },
  { label: "Mastercard", icon: <MasterCardIcon /> },
  { label: "Paypal", icon: <PaypalIcon /> },
];

const PaymentList = () => {
  const [selectedMethod, setSelectedMethod] = useState("Visa");

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {paymentMethods.map((item) => (
          <PayMethodCard
            key={item.label}
            title={item.label}
            icon={item.icon}
            onPress={() => setSelectedMethod(item.label)}
            isSelected={selectedMethod === item.label}
          />
        ))}
      </View>
    </View>
  );
};

export default PaymentList;

const styles = StyleSheet.create({
  container: {
    marginTop: vs(15),
    paddingHorizontal: s(12),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between", 
    alignItems: "center",
  },
});
