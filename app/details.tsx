import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const details = () => {
  return (
    <ScrollView
        contentContainerStyle={{
            gap: 16,
            padding: 16,
            justifyContent: "center",
            alignItems: "center",
        }}
    >
      <Text>details</Text>
    </ScrollView>
  )
}

export default details

const styles = StyleSheet.create({})