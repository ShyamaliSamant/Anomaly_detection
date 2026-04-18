import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSimulation } from '../../context/SimulationContext';
import LiveWaveformGraph from '../../components/LiveWaveformGraph';
import AIIntelligencePanel from '../../components/AIIntelligencePanel';
import DigitalTwin from '../../components/DigitalTwin';
import EventTicker from '../../components/EventTicker';
import CriticalAlertModal from '../../components/CriticalAlertModal';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';

const { width: screenWidth } = Dimensions.get('window');

export default function Dashboard() {
  const {
    demoActive,
    setDemoActive,
    mode,
    riskLevel,
    score,
    isListening,
    setIsListening,
  } = useSimulation();

  const modeColors = {
    AUTO: COLORS.neon.green,
    ADAPTIVE: COLORS.neon.yellow,
    CRITICAL: COLORS.neon.red,
  };
  const modeColor = modeColors[mode] || COLORS.neon.green;

  const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: COLORS.surface[900],
    },
    container: {
      flex: 1,
      backgroundColor: COLORS.surface[900],
    },
    headerBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 10,
      backgroundColor: COLORS.surface[800],
      borderBottomWidth: 1,
      borderBottomColor: COLORS.neon.green + '15',
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    statusIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    statusText: {
      ...TYPOGRAPHY.labelSmall,
      color: isListening ? COLORS.neon.green : COLORS.text.muted,
      fontWeight: '700',
      textTransform: 'uppercase',
    },
    machineInfo: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.muted,
    },
    divider: {
      width: 1,
      height: 16,
      backgroundColor: COLORS.surface[500],
    },
    controls: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    scrollContent: {
      flexGrow: 1,
      padding: 16,
      gap: 16,
    },
    grid: {
      flexDirection: 'row',
      gap: 16,
    },
    graphContainer: {
      flex: 0.6,
      minHeight: 200,
    },
    panelContainer: {
      flex: 0.4,
      minHeight: 200,
    },
    twinContainer: {
      flex: 0.4,
      minHeight: 200,
    },
    tickerContainer: {
      flex: 1,
      minHeight: 200,
    },
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header Bar */}
        <View style={styles.headerBar}>
          <View style={styles.headerLeft}>
            <View style={styles.statusIndicator}>
              <MaterialCommunityIcons
                name={isListening ? 'wifi' : 'wifi-off'}
                size={13}
                color={isListening ? COLORS.neon.green : COLORS.text.muted}
              />
              <Text style={styles.statusText}>
                {isListening ? 'ACQUIRING SIGNAL' : 'IDLE'}
              </Text>
            </View>
            <View style={styles.divider} />
            <Text style={styles.machineInfo}>
              Machine #12 — Bay 4A — Plant Floor 2
            </Text>
          </View>

          {/* Controls */}
          <View style={styles.controls}>
            <Button
              label="START"
              onPress={() => setDemoActive(true)}
              variant="primary"
              size="sm"
              disabled={demoActive}
            />
            <Button
              label="STOP"
              onPress={() => setDemoActive(false)}
              variant="danger"
              size="sm"
              disabled={!demoActive}
            />
            <Button
              label="RESET"
              onPress={() => {
                setDemoActive(false);
                setTimeout(() => setDemoActive(true), 200);
              }}
              variant="secondary"
              size="sm"
            />
          </View>
        </View>

        {/* Content */}
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Live Waveform & AI Panel */}
          <View style={styles.grid}>
            <View style={styles.graphContainer}>
              <LiveWaveformGraph />
            </View>
            <View style={styles.panelContainer}>
              <AIIntelligencePanel />
            </View>
          </View>

          {/* Digital Twin & Event Ticker */}
          <View style={styles.grid}>
            <View style={styles.twinContainer}>
              <DigitalTwin />
            </View>
            <View style={styles.tickerContainer}>
              <EventTicker />
            </View>
          </View>

          {/* Demo Status Badge */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {demoActive ? (
              <Badge variant="success" label="LIVE — Demo Active" />
            ) : (
              <Badge variant="warning" label="IDLE — Demo Paused" />
            )}
            <Badge variant="info" label={`Mode: ${mode}`} />
            <Badge
              variant={
                riskLevel === 'NORMAL'
                  ? 'success'
                  : riskLevel === 'ELEVATED'
                  ? 'warning'
                  : 'error'
              }
              label={`Risk: ${riskLevel}`}
            />
          </View>
        </ScrollView>
      </View>

      {/* Critical Alert Modal */}
      <CriticalAlertModal />
    </SafeAreaView>
  );
}
