import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Button, Layout } from '../components';
import { productionService, ProductionHouse } from '../services/productionService';
import { messageService } from '../services/messageService';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductionDetail'>;

export default function ProductionDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const [production, setProduction] = useState<ProductionHouse | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProduction = useCallback(async () => {
    try {
      const data = await productionService.getById(id);
      setProduction(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduction();
  }, [fetchProduction]);

  if (loading) {
    return (
      <Layout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.brand.gold} />
        </View>
      </Layout>
    );
  }

  if (!production) {
    return (
      <Layout>
        <SafeAreaView style={styles.errorContainer}>
          <Typography variant="body">Production house not found.</Typography>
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
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1485846234645-a62644ef7467?w=800' }} // Generic cinematic bg
            style={styles.heroBg}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.85)']}
            style={StyleSheet.absoluteFill}
          />

          <SafeAreaView style={styles.header} edges={['top']}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="close" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
            <View style={{ width: scale(40) }} />
          </SafeAreaView>

          <View style={styles.profileHeader}>
            <View style={styles.logoContainer}>
              <Image
                source={{ uri: production.logo }}
                style={styles.logo}
              />
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-done" size={scale(14)} color={theme.colors.white} />
              </View>
            </View>
            <Typography variant="h1" color={theme.colors.white} bold style={styles.companyName}>{production.name.toUpperCase()}</Typography>
            <Typography variant="label" color={theme.colors.brand.gold} bold style={styles.companyType}>
              {production.type.toUpperCase()}
            </Typography>

            <View style={styles.locationRow}>
              <Ionicons name="location" size={scale(16)} color={theme.colors.gray[300]} />
              <Typography variant="caption" color={theme.colors.gray[300]} bold>{production.location.toUpperCase()}, PAKISTAN</Typography>
            </View>
          </View>
        </View>

        <View style={styles.mainContent}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Typography variant="h2" bold>85+</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>FILMS</Typography>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Typography variant="h2" bold>{production.rating}</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>RATING</Typography>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Typography variant="h2" bold>15+</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>YEARS</Typography>
            </View>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionTitle}>OUR VISION</Typography>
            <Typography variant="body" color={theme.colors.gray[600]} style={styles.description}>
              {production.description}
            </Typography>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionTitle}>SERVICES</Typography>
            <View style={styles.servicesGrid}>
              {production.services.map((service, idx) => (
                <View key={idx} style={styles.serviceBadge}>
                  <Typography variant="caption" bold color={theme.colors.black}>{service.toUpperCase()}</Typography>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionTitle}>RECENT PRODUCTIONS</Typography>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productionList} style={styles.prodScroll}>
              {['Ishq Murshid', 'Dastaan', 'Tere Bin'].map((p, i) => (
                <View key={i} style={styles.productionCard}>
                  <View style={styles.prodPlaceholder}>
                    <Ionicons name="play" size={scale(30)} color={theme.colors.brand.gold} />
                  </View>
                  <Typography variant="caption" bold style={styles.prodTitle}>{p.toUpperCase()}</Typography>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footerWrapper}>
        <SafeAreaView edges={['bottom']} style={styles.footerContainer}>
          <View style={styles.footer}>
            <Button
              title="CONTACT FOR COLLABORATION"
              style={styles.contactBtn}
              onPress={async () => {
                const convId = await messageService.getOrCreateConversation(id);
                if (convId) {
                  navigation.navigate('Chat', { conversationId: convId, name: production.name, avatar: production.logo });
                }
              }}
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
    height: verticalScale(450),
    backgroundColor: theme.colors.black,
    justifyContent: 'center',
  },
  heroBg: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.6,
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
    borderRadius: theme.roundness.none,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  profileHeader: {
    alignItems: 'center',
    paddingHorizontal: scale(25),
    marginTop: verticalScale(40),
  },
  logoContainer: {
    position: 'relative',
    marginBottom: verticalScale(20),
  },
  logo: {
    width: scale(120),
    height: scale(120),
    borderRadius: theme.roundness.none,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.2)',
    backgroundColor: theme.colors.gray[100],
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: theme.colors.accent.blue,
    width: scale(28),
    height: scale(28),
    borderRadius: theme.roundness.none,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.black,
  },
  companyName: {
    letterSpacing: 1,
    textAlign: 'center',
  },
  companyType: {
    marginTop: verticalScale(8),
    letterSpacing: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(6),
    marginTop: verticalScale(12),
  },
  mainContent: {
    borderTopWidth: 2,
    borderTopColor: theme.colors.black,
    marginTop: verticalScale(-40),
    backgroundColor: theme.colors.white,
    paddingHorizontal: scale(25),
    paddingTop: verticalScale(35),
    ...theme.elevation.md,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: theme.colors.gray[50],
    borderRadius: theme.roundness.none,
    paddingVertical: verticalScale(25),
    borderWidth: 2,
    borderColor: theme.colors.black,
    ...theme.elevation.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: '60%',
    backgroundColor: theme.colors.gray[200],
    alignSelf: 'center',
  },
  section: {
    marginTop: verticalScale(40),
  },
  sectionTitle: {
    marginBottom: verticalScale(18),
    letterSpacing: 2,
    color: theme.colors.gray[400],
  },
  description: {
    lineHeight: verticalScale(26),
    fontSize: scale(15),
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(10),
  },
  serviceBadge: {
    backgroundColor: theme.colors.gray[50],
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(10),
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  prodScroll: {
    marginHorizontal: scale(-25),
  },
  productionList: {
    gap: scale(15),
    paddingHorizontal: scale(25),
  },
  productionCard: {
    width: scale(160),
  },
  prodPlaceholder: {
    width: '100%',
    height: verticalScale(220),
    backgroundColor: theme.colors.gray[900],
    borderRadius: theme.roundness.none,
    marginBottom: verticalScale(12),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.black,
  },
  prodTitle: {
    textAlign: 'center',
    letterSpacing: 1,
  },
  footerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  footerContainer: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[50],
  },
  footer: {
    padding: scale(25),
  },
  contactBtn: {
    height: scale(64),
    backgroundColor: theme.colors.black,
  },
});
