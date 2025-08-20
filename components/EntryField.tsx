import React from "react";
import { TextInput, StyleSheet } from "react-native";

type Props = React.ComponentProps<typeof TextInput>;

export default function EntryField(props: Props) {
  return (
    <TextInput
      {...props}
      placeholderTextColor="#999"
      style={[styles.input, props.style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderBottomWidth: 1,
    borderColor: "#000",
    paddingVertical: 10,
    fontSize: 18,
    color: "#000",
  },
});
