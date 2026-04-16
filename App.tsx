import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { FAB } from './src/components/FAB';

export default function App() {
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  
  const decreaseA = () => scoreA > 0 && setScoreA(scoreA - 1);
  const decreaseB = () => scoreB > 0 && setScoreB(scoreB - 1);

  
  const getStyle = (mine: number, rival: number) => {
    if (mine > rival) return { color: 'green' };
    if (mine < rival) return { color: 'red' };
    return { color: 'black' };
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>ScoreMaster Pro</Text>
      
      <View style={styles.row}>
        <View style={styles.team}>
          <Text>Equipo A</Text>
          <Text style={[styles.score, getStyle(scoreA, scoreB)]}>{scoreA}</Text>
          <FAB label="+1" onPress={() => setScoreA(scoreA + 1)} />
          <FAB label="-1" onPress={decreaseA} style={styles.btnMinus} />
        </View>

        <View style={styles.team}>
          <Text>Equipo B</Text>
          <Text style={[styles.score, getStyle(scoreB, scoreA)]}>{scoreB}</Text>
          <FAB label="+1" onPress={() => setScoreB(scoreB + 1)} />
          <FAB label="-1" onPress={decreaseB} style={styles.btnMinus} />
        </View>
      </View>

      <View style={styles.reset}>
        <FAB label="Reset" onPress={() => { setScoreA(0); setScoreB(0); }} style={styles.btnReset} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', backgroundColor: '#fff' },
  title: { textAlign: 'center', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
  team: { alignItems: 'center', gap: 10 },
  score: { fontSize: 60, fontWeight: 'bold' },
  btnMinus: { backgroundColor: 'orange', marginTop: 5 },
  btnReset: { backgroundColor: 'red', width: 100, borderRadius: 10 },
  reset: { alignItems: 'center', marginTop: 40 }
});