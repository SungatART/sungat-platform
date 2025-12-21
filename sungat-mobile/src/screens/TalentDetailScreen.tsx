import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TalentProfile } from '../types';
import { scale, verticalScale, CONTENT_WIDTH } from '../utils/responsive';
import { Typography, Button, Layout } from '../components';
import { talentService } from '../services/talentService';

type Props = NativeStackScreenProps<RootStackParamList, 'TalentDetail'>;

export default function TalentDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const [talent, setTalent] = useState<TalentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTalent = useCallback(async () => {
    try {
      const data = await talentService.getById(id);
      setTalent(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTalent();
  }, [fetchTalent]);

  if (loading) {
    return (
      <Layout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.brand.gold} />
        </View>
      </Layout>
    );
  }

  if (!talent) {
    return (
      <Layout>
        <SafeAreaView style={styles.errorContainer}>
          <Typography variant="body">Talent not found.</Typography>
          <Button title="Back" onPress={() => navigation.goBack()} style={{ marginTop: 20 }} />
        </SafeAreaView>
      </Layout>
    );
  }

  return (
    <Layout>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero Header */}
        <View style={styles.heroWrap}>
          <Image
            source={{ uri: talent.avatar }}
            style={styles.cover}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.7)', 'transparent', 'rgba(0,0,0,0.85)']}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView style={styles.navBar} edges={['top']}>
            <TouchableOpacity style={styles.navBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="close" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navBtn}>
              <Ionicons name="share-social" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
          </SafeAreaView>

          <View style={styles.heroText}>
            <View style={styles.verifyRow}>
              <Typography variant="h1" color={theme.colors.white} bold style={styles.talentName}>{talent.name.toUpperCase()}</Typography>
              {talent.verified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark-circle" size={scale(18)} color={theme.colors.white} />
                </View>
              )}
            </View>
            <View style={styles.categoryRow}>
              <Typography variant="label" color={theme.colors.brand.gold} bold style={styles.category}>
                {talent.category.toUpperCase()}
              </Typography>
              <View style={styles.dot} />
              <Typography variant="label" color={theme.colors.gray[300]}>
                {talent.location.toUpperCase()}
              </Typography>
            </View>
          </View>
        </View>

        <View style={styles.mainContent}>
          {/* Key Stats */}
          <View style={styles.statsBar}>
            <View style={styles.statBox}>
              <Typography variant="h2" bold>{talent.rating}</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>RATING</Typography>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Typography variant="h2" bold>{talent.reviewCount || '10+'}</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>SHOWS</Typography>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Typography variant="h2" bold>5.0K</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>REACH</Typography>
            </View>
          </View>

          {/* Bio Section */}
          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionTitle}>BIOGRAPHY</Typography>
            <Typography variant="body" color={theme.colors.gray[700]} style={styles.bioText}>
              {talent.bio}
            </Typography>
          </View>

          {/* Experience Section */}
          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionTitle}>EXPERIENCE & SKILLS</Typography>
            <Typography variant="body" color={theme.colors.gray[700]}>
              {talent.experience}
            </Typography>
            <View style={styles.skillsRow}>
              {talent.skills?.map((skill, idx) => (
                <View key={idx} style={styles.skillBadge}>
                  <Typography variant="caption" bold color={theme.colors.black}>{skill.toUpperCase()}</Typography>
                </View>
              ))}
            </View>
          </View>

          {/* Portfolio Grid */}
          {talent.portfolio && talent.portfolio.length > 0 && (
            <View style={styles.section}>
              <Typography variant="label" bold style={styles.sectionTitle}>PORTFOLIO</Typography>
              <View style={styles.portfolioGrid}>
                {talent.portfolio.map((img, idx) => (
                  <View key={idx} style={[styles.portfolioItem, idx === 0 && styles.portfolioLarge]}>
                    <Image source={{ uri: img }} style={styles.portfolioImg} />
                    <LinearGradient
                      colors={['transparent', 'rgba(0,0,0,0.5)']}
                      style={StyleSheet.absoluteFill}
                    />
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sticky Action Button */}
      <View style={styles.footerWrapper}>
        <SafeAreaView edges={['bottom']} style={styles.footerContainer}>
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.messageBtn}
              onPress={() => navigation.navigate('Chat', { conversationId: talent.id, name: talent.name, avatar: talent.avatar })}
            >
              <Ionicons name="chatbubble" size={scale(24)} color={theme.colors.black} />
            </TouchableOpacity>
            <Button
              title="REQUEST BOOKING"
              style={styles.primaryBtn}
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
  heroWrap: {
    height: verticalScale(550),
    backgroundColor: theme.colors.black,
  },
  cover: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: scale(20),
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  navBtn: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroText: {
    position: 'absolute',
    bottom: verticalScale(60),
    left: scale(25),
    right: scale(25),
  },
  talentName: {
    letterSpacing: 1,
  },
  verifyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  verifiedBadge: {
    backgroundColor: '#3897f0', // Standard verification blue
    borderRadius: scale(12),
    width: scale(24),
    height: scale(24),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(8),
  },
  category: {
    letterSpacing: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.gray[500],
    marginHorizontal: scale(10),
  },
  mainContent: {
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    marginTop: verticalScale(-40),
    backgroundColor: theme.colors.white,
    paddingHorizontal: scale(25),
    paddingTop: verticalScale(35),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  statsBar: {
    flexDirection: 'row',
    backgroundColor: theme.colors.gray[50],
    borderRadius: scale(25),
    paddingVertical: verticalScale(25),
    borderWidth: 1.5,
    borderColor: theme.colors.gray[100],
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1.5,
    height: '60%',
    backgroundColor: theme.colors.gray[200],
    alignSelf: 'center',
  },
  section: {
    marginTop: verticalScale(40),
  },
  sectionTitle: {
    letterSpacing: 2,
    marginBottom: verticalScale(18),
    color: theme.colors.gray[400],
  },
  bioText: {
    lineHeight: verticalScale(26),
    fontSize: scale(15),
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(10),
    marginTop: verticalScale(15),
  },
  skillBadge: {
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(8),
    backgroundColor: theme.colors.gray[50],
    borderRadius: scale(10),
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
  },
  portfolioGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(12),
  },
  portfolioItem: {
    width: (CONTENT_WIDTH - scale(62)) / 2,
    height: verticalScale(180),
    borderRadius: scale(20),
    overflow: 'hidden',
    backgroundColor: theme.colors.gray[100],
  },
  portfolioLarge: {
    width: '100%',
    height: verticalScale(300),
  },
  portfolioImg: {
    width: '100%',
    height: '100%',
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
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[50],
    paddingBottom: verticalScale(10),
  },
  footer: {
    paddingVertical: verticalScale(20),
    paddingHorizontal: scale(25),
    flexDirection: 'row',
    gap: scale(20),
    alignItems: 'center',
  },
  messageBtn: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(20),
    borderWidth: 2,
    borderColor: theme.colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
  },
  primaryBtn: {
    flex: 1,
    height: scale(64),
    backgroundColor: theme.colors.black,
  },
});
