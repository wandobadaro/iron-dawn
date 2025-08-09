import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../config/constants';

export default function ResourceBar({ 
  label, 
  current, 
  max, 
  color = COLORS.ACCENT,
  showNumbers = true,
  height = 8,
  style = {}
}) {
  const percentage = max > 0 ? (current / max) * 100 : 0;
  
  const getBarColor = () => {
    if (percentage > 70) return color;
    if (percentage > 30) return COLORS.WARNING;
    return COLORS.DANGER;
  };

  return (
    <View style={[styles.container, style]}>
      {label && (
        <View style={styles.header}>
          <Text style={styles.label}>{label}</Text>
          {showNumbers && (
            <Text style={styles.numbers}>
              {current.toLocaleString()}/{max.toLocaleString()}
            </Text>
          )}
        </View>
      )}
      
      <View style={[styles.barContainer, { height }]}>
        <View 
          style={[
            styles.bar, 
            { 
              width: `${Math.min(percentage, 100)}%`,
              backgroundColor: getBarColor()
            }
          ]} 
        />
      </View>
      
      {!label && showNumbers && (
        <Text style={styles.numbersBelow}>
          {current.toLocaleString()}/{max.toLocaleString()}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  label: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
    fontWeight: 'bold',
  },
  numbers: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 12,
    fontWeight: 'bold',
  },
  numbersBelow: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
  },
  barContainer: {
    backgroundColor: 'rgba(245, 245, 220, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(139, 69, 19, 0.3)',
  },
  bar: {
    height: '100%',
    borderRadius: 3,
    minWidth: 2,
  },
});

