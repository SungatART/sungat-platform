import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, StatusBar, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, CastingCall } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Button, Badge, Layout } from '../components';
import { opportunityService } from '../services/opportunityService';
import { messageService } from '../services/messageService';

type Props = NativeStackScreenProps<RootStackParamList, 'CastingCallDetail'>;

export default function CastingCallDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const [opportunity, setOpportunity] = useState<CastingCall | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  const fetchOpportunity = useCallback(async () => {
    try {
      const data = await opportunityService.getById(id);
      setOpportunity(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchOpportunity();
  }, [fetchOpportunity]);

  const handleApply = async () => {
    setApplying(true);
    try {
      await opportunityService.applyToCastingCall(id);
      Alert.alert('Studio Confirmation', 'Your application for this cinematic project has been recorded.', [
        { text: 'PROCEED', onPress: () => navigation.goBack() }
      ]);
    } catch (error: unknown) {
      const err = error as Error;
      Alert.alert('Transmission Error', err.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <Layout style={{ backgroundColor: '#020202' }}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.tvGreen} />
        </View>
      </Layout>
    );
  }

  if (!opportunity) {
    return (
      <Layout style={{ backgroundColor: '#020202' }}>
        <SafeAreaView style={styles.errorContainer}>
          <Typography variant="body" color={theme.colors.white}>Opportunity not found.</Typography>
          <Button title="RETURN TO HUB" variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: 20 }} />
        </SafeAreaView>
      </Layout>
    );
  }

  return (
    <Layout style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <LinearGradient
            colors={['rgba(2,2,2,0.6)', 'rgba(2,2,2,0.9)', 'rgba(2,2,2,1)']}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView edges={['top']} style={styles.header}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.backBtn}>
              <Ionicons name="share-social-outline" size={scale(22)} color={theme.colors.white} />
            </TouchableOpacity>
          </SafeAreaView>

          <View style={styles.heroInfo}>
            <Badge
              label={opportunity.type.toUpperCase()}
              variant="glass"
              color={theme.colors.tvGreen}
              style={styles.typeBadge}
            />
            <Typography variant="h1" color={theme.colors.white} bold style={styles.title}>
              {opportunity.title.toUpperCase()}
            </Typography>
            <View style={styles.productionRow}>
              <Typography variant="body" color={theme.colors.gray[500]} style={{ letterSpacing: 0.5 }}>By </Typography>
              <Typography variant="body" color={theme.colors.tvGreen} bold>{opportunity.productionCompany}</Typography>
            </View>

            <View style={styles.metaGrid}>
              <View style={styles.metaBox}>
                <Ionicons name="location-outline" size={scale(16)} color={theme.colors.tvGreen} />
                <Typography variant="caption" color={theme.colors.gray[200]} bold style={{ letterSpacing: 1 }}>
                  {opportunity.location.toUpperCase()}
                </Typography>
              </View>
              <View style={styles.metaBox}>
                <Ionicons name="time-outline" size={scale(16)} color={theme.colors.tvGreen} />
                <Typography variant="caption" color={theme.colors.gray[200]} bold style={{ letterSpacing: 1 }}>
                  {opportunity.deadline.toUpperCase()}
                </Typography>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.mainContent}>
          <View style={styles.compensationBar}>
            <View>
              <Typography variant="label" color={theme.colors.gray[600]} bold style={{ letterSpacing: 1 }}>BUDGET SCHEDULE</Typography>
              <Typography variant="h2" bold color={theme.colors.tvGreen} style={{ marginTop: 2 }}>{opportunity.compensation}</Typography>
            </View>
            <View style={styles.cashCircle}>
              <Ionicons name="film-outline" size={scale(24)} color={theme.colors.tvGreen} />
            </View>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold color={theme.colors.gray[500]} style={styles.sectionLabel}>CREATIVE BREIF</Typography>
            <Typography variant="body" color={theme.colors.gray[300]} style={styles.descriptionText}>
              {opportunity.description}
            </Typography>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold color={theme.colors.gray[500]} style={styles.sectionLabel}>REQUIRED PROFILE</Typography>
            <View style={styles.requirementList}>
              {opportunity.requirements.map((req, i) => (
                <View key={i} style={styles.reqItem}>
                  <View style={styles.reqDot} />
                  <Typography variant="body" color={theme.colors.gray[200]} style={{ flex: 1 }}>{req}</Typography>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold color={theme.colors.gray[500]} style={styles.sectionLabel}>PROJECT DETAILS</Typography>
            <View style={styles.detailGrid}>
              <View style={styles.detailCard}>
                <Typography variant="label" color={theme.colors.gray[600]} bold>STATUS</Typography>
                <Typography variant="body" bold color={opportunity.status === 'open' ? theme.colors.tvGreen : theme.colors.recordRed} style={{ marginTop: 4 }}>
                  {opportunity.status.toUpperCase()}
                </Typography>
              </View>
              <View style={styles.detailCard}>
                <Typography variant="label" color={theme.colors.gray[600]} bold>VETTED</Typography>
                <Typography variant="body" bold color={theme.colors.white} style={{ marginTop: 4 }}>SUNGAT PRIME</Typography>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footerWrapper}>
        <SafeAreaView edges={['bottom']} style={styles.footerContainer}>
          <View style={styles.footerContent}>
            <View style={styles.footerActions}>
              <TouchableOpacity
                style={styles.messageBtn}
                onPress={async () => {
                  if (opportunity.producerId) {
                    const convId = await messageService.getOrCreateConversation(opportunity.producerId);
                    if (convId) {
                      navigation.navigate('Chat', { conversationId: convId, name: opportunity.productionCompany });
                    }
                  } else {
                    Alert.alert('System Error', 'Producer information not available for this project.');
                  }
                }}
              >
                <Ionicons name="chatbubble-ellipses-outline" size={scale(24)} color={theme.colors.white} />
              </TouchableOpacity>
              <Button
                title={applying ? "SECURED CHANNEL..." : "SUBMIT APPLICATION"}
                onPress={handleApply}
                loading={applying}
                disabled={applying || opportunity.status === 'closed'}
                style={styles.applyBtn}
                textStyle={{ color: theme.colors.void, fontWeight: 'bold', letterSpacing: 2 }}
              />
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020202',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  scrollContent: {
    paddingBottom: verticalScale(140),
  },
  heroSection: {
    height: verticalScale(380),
    backgroundColor: '#020202',
    paddingHorizontal: scale(25),
    justifyContent: 'center',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(20),
    zIndex: 10,
  },
  backBtn: {
    width: scale(44),
    height: scale(44),
    borderRadius: theme.roundness.none,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  heroInfo: {
    marginTop: verticalScale(20),
  },
  typeBadge: {
    alignSelf: 'flex-start',
    marginBottom: verticalScale(15),
  },
  title: {
    fontSize: scale(32),
    letterSpacing: 1,
    lineHeight: verticalScale(40),
    fontFamily: theme.fonts.display,
  },
  productionRow: {
    flexDirection: 'row',
    marginTop: verticalScale(8),
    alignItems: 'center',
  },
  metaGrid: {
    flexDirection: 'row',
    marginTop: verticalScale(30),
    gap: scale(15),
  },
  metaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  mainContent: {
    paddingHorizontal: scale(25),
    paddingTop: verticalScale(10),
  },
  compensationBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    padding: scale(20),
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    ...theme.elevation.sm,
  },
  cashCircle: {
    width: scale(52),
    height: scale(52),
    borderRadius: scale(26),
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: verticalScale(40),
  },
  sectionLabel: {
    letterSpacing: 2,
    fontSize: scale(10),
    fontFamily: theme.fonts.bold,
    marginBottom: verticalScale(15),
  },
  descriptionText: {
    lineHeight: verticalScale(26),
    fontSize: scale(15),
  },
  requirementList: {
    gap: verticalScale(15),
  },
  reqItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: scale(12),
  },
  reqDot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
    backgroundColor: theme.colors.tvGreen,
    marginTop: verticalScale(8),
  },
  detailGrid: {
    flexDirection: 'row',
    gap: scale(15),
  },
  detailCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.02)',
    padding: scale(15),
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  footerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  footerContainer: {
    backgroundColor: 'rgba(2,2,2,0.85)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  footerContent: {
    paddingHorizontal: scale(25),
    paddingVertical: verticalScale(20),
  },
  applyBtn: {
    height: scale(56),
    backgroundColor: theme.colors.tvGreen,
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: theme.colors.black,
    ...theme.elevation.sm,
    flex: 1,
  },
  footerActions: {
    flexDirection: 'row',
    gap: scale(15),
    alignItems: 'center',
  },
  messageBtn: {
    width: scale(56),
    height: scale(56),
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
});
