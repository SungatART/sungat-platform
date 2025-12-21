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
      Alert.alert('Success', 'Your application has been submitted successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error: unknown) {
      const err = error as Error;
      Alert.alert('Application Failed', err.message || 'Something went wrong');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.brand.gold} />
        </View>
      </Layout>
    );
  }

  if (!opportunity) {
    return (
      <Layout>
        <SafeAreaView style={styles.errorContainer}>
          <Typography variant="body">Opportunity not found.</Typography>
          <Button title="Back" onPress={() => navigation.goBack()} style={{ marginTop: 20 }} />
        </SafeAreaView>
      </Layout>
    );
  }

  return (
    <Layout>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <LinearGradient
            colors={[theme.colors.black, theme.colors.gray[900]]}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView edges={['top']} style={styles.header}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="close" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.backBtn}>
              <Ionicons name="share-social" size={scale(22)} color={theme.colors.white} />
            </TouchableOpacity>
          </SafeAreaView>

          <View style={styles.heroInfo}>
            <Badge label={opportunity.type.toUpperCase()} variant="outline" color={theme.colors.brand.gold} style={styles.typeBadge} />
            <Typography variant="h1" color={theme.colors.white} bold style={styles.title}>{opportunity.title.toUpperCase()}</Typography>
            <View style={styles.productionRow}>
              <Typography variant="body" color={theme.colors.gray[400]}>Project by </Typography>
              <Typography variant="body" color={theme.colors.brand.gold} bold>{opportunity.productionCompany}</Typography>
            </View>

            <View style={styles.metaGrid}>
              <View style={styles.metaBox}>
                <Ionicons name="location" size={scale(16)} color={theme.colors.brand.gold} />
                <Typography variant="caption" color={theme.colors.white} bold>{opportunity.location.toUpperCase()}</Typography>
              </View>
              <View style={styles.metaBox}>
                <Ionicons name="time" size={scale(16)} color={theme.colors.brand.gold} />
                <Typography variant="caption" color={theme.colors.white} bold>{opportunity.deadline.toUpperCase()}</Typography>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.mainContent}>
          <View style={styles.compensationBar}>
            <View>
              <Typography variant="label" color={theme.colors.gray[400]} bold>COMPENSATION & BUDGET</Typography>
              <Typography variant="h2" bold color={theme.colors.black}>{opportunity.compensation}</Typography>
            </View>
            <Ionicons name="cash-outline" size={scale(32)} color={theme.colors.gray[100]} />
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionLabel}>DESCRIPTION</Typography>
            <Typography variant="body" color={theme.colors.gray[600]} style={styles.descriptionText}>
              {opportunity.description}
            </Typography>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionLabel}>REQUIRED PROFILE</Typography>
            <View style={styles.requirementList}>
              {opportunity.requirements.map((req, i) => (
                <View key={i} style={styles.reqItem}>
                  <View style={styles.reqDot} />
                  <Typography variant="body" color={theme.colors.gray[700]} bold>{req}</Typography>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionLabel}>ADDITIONAL DETAILS</Typography>
            <View style={styles.detailGrid}>
              <View style={styles.detailCard}>
                <Typography variant="label" color={theme.colors.gray[400]}>STATUS</Typography>
                <Typography variant="body" bold color={opportunity.status === 'open' ? theme.colors.accent.green : theme.colors.accent.red}>
                  {opportunity.status.toUpperCase()}
                </Typography>
              </View>
              <View style={styles.detailCard}>
                <Typography variant="label" color={theme.colors.gray[400]}>POSTED</Typography>
                <Typography variant="body" bold>2 DAYS AGO</Typography>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footerWrapper}>
        <SafeAreaView edges={['bottom']} style={styles.footerContainer}>
          <View style={styles.footerContent}>
            <Button
              title={applying ? "SUBMITTING..." : "APPLY FOR PROJECT"}
              onPress={handleApply}
              loading={applying}
              disabled={applying || opportunity.status === 'closed'}
              style={styles.applyBtn}
            />
          </View>
        </SafeAreaView>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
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
    backgroundColor: theme.colors.black,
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
    paddingHorizontal: scale(15),
    zIndex: 10,
  },
  backBtn: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroInfo: {
    marginTop: verticalScale(40),
  },
  typeBadge: {
    alignSelf: 'flex-start',
    marginBottom: verticalScale(15),
  },
  title: {
    letterSpacing: 2,
    lineHeight: verticalScale(38),
  },
  productionRow: {
    flexDirection: 'row',
    marginTop: verticalScale(10),
    alignItems: 'center',
  },
  metaGrid: {
    flexDirection: 'row',
    marginTop: verticalScale(25),
    gap: scale(20),
  },
  metaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderRadius: scale(10),
  },
  mainContent: {
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    marginTop: verticalScale(-40),
    paddingHorizontal: scale(25),
    paddingTop: verticalScale(30),
  },
  compensationBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.gray[50],
    padding: scale(20),
    borderRadius: scale(25),
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
  },
  section: {
    marginTop: verticalScale(35),
  },
  sectionLabel: {
    letterSpacing: 2,
    color: theme.colors.gray[400],
    marginBottom: verticalScale(15),
  },
  descriptionText: {
    lineHeight: verticalScale(24),
    fontSize: scale(15),
  },
  requirementList: {
    gap: verticalScale(12),
  },
  reqItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
  },
  reqDot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
    backgroundColor: theme.colors.brand.gold,
  },
  detailGrid: {
    flexDirection: 'row',
    gap: scale(15),
  },
  detailCard: {
    flex: 1,
    backgroundColor: theme.colors.gray[50],
    padding: scale(15),
    borderRadius: scale(15),
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
  },
  footerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  footerContainer: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[50],
  },
  footerContent: {
    padding: scale(25),
  },
  applyBtn: {
    height: scale(64),
  },
});
