import { View, Text } from 'react-native'
import React from 'react'
import { globalStyles } from '../styles/global';


// Types of maccro card props
type MaccroCardProps = {
     label: string;
    value: string;
    goal: string;
    color: string;
}

const MacroCard = ({
    label,
    value,
    goal,
    color
} : MaccroCardProps) => {
  return (
    <View style={[globalStyles.card, {borderLeftColor: color}]}>
      <Text style={globalStyles.label}>{label}</Text>
      <Text style={globalStyles.value}>{value}</Text>
      <Text style={globalStyles.goal}>/{goal}</Text>
    </View>
  )
}

export default MacroCard