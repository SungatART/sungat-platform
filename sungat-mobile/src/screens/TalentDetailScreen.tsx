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
import { messageService } from '../services/messageService';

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
      <Layout style={{ backgroundColor: '#020202' }}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.tvGreen} />
        </View>
      </Layout>
    );
  }

  if (!talent) {
    return (
      <Layout style={{ backgroundColor: '#020202' }}>
        <SafeAreaView style={styles.errorContainer}>
          <Typography variant="body" color={theme.colors.white}>Talent not found.</Typography>
          <Button title="BACK TO STUDIO" variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: 20 }} />
        </SafeAreaView>
      </Layout>
    );
  }

  return (
    <Layout style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero Header */}
        <View style={styles.heroWrap}>
          <Image
            source={{ uri: talent.avatar }}
            style={styles.cover}
          />
          <LinearGradient
            colors={['rgba(2,2,2,0.6)', 'transparent', 'rgba(2,2,2,1)']}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView style={styles.navBar} edges={['top']}>
            <TouchableOpacity style={styles.navBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navBtn}>
              <Ionicons name="share-social-outline" size={scale(22)} color={theme.colors.white} />
            </TouchableOpacity>
          </SafeAreaView>

          <View style={styles.heroText}>
            <View style={styles.verifyRow}>
              <Typography variant="h1" color={theme.colors.white} bold style={styles.talentName}>
                {talent.name.toUpperCase()}
              </Typography>
              {talent.verified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark" size={scale(14)} color={theme.colors.void} />
                </View>
              )}
            </View>
            <View style={styles.categoryRow}>
              <Typography variant="label" color={theme.colors.tvGreen} bold style={styles.category}>
                {talent.category.toUpperCase()}
              </Typography>
              <View style={styles.dot} />
              <Typography variant="label" color={theme.colors.gray[400]} style={{ letterSpacing: 1 }}>
                {talent.location.toUpperCase()}
              </Typography>
            </View>
          </View>
        </View>

        <View style={styles.mainContent}>
          {/* Key Stats */}
          <View style={styles.statsBar}>
            <View style={styles.statBox}>
              <Typography variant="h2" bold color={theme.colors.white}>{talent.rating}</Typography>
              <Typography variant="label" color={theme.colors.gray[600]} bold>RATING</Typography>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Typography variant="h2" bold color={theme.colors.white}>{talent.reviewCount || '12'}</Typography>
              <Typography variant="label" color={theme.colors.gray[600]} bold>PROJECTS</Typography>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Typography variant="h2" bold color={theme.colors.white}>5.0K</Typography>
              <Typography variant="label" color={theme.colors.gray[600]} bold>REACH</Typography>
            </View>
          </View>

          {/* Bio Section */}
          <View style={styles.section}>
            <Typography variant="label" bold color={theme.colors.gray[500]} style={styles.sectionTitle}>BIOGRAPHY</Typography>
            <Typography variant="body" color={theme.colors.gray[300]} style={styles.bioText}>
              {talent.bio}
            </Typography>
          </View>

          {/* Experience Section */}
          <View style={styles.section}>
            <Typography variant="label" bold color={theme.colors.gray[500]} style={styles.sectionTitle}>EXPERIENCE & EXPERTISE</Typography>
            <Typography variant="body" color={theme.colors.gray[400]} style={{ lineHeight: verticalScale(24) }}>
              {talent.experience}
            </Typography>
            <View style={styles.skillsRow}>
              {talent.skills?.map((skill, idx) => (
                <View key={idx} style={styles.skillBadge}>
                  <View style={styles.skillDot} />
                  <Typography variant="caption" bold color={theme.colors.gray[200]} style={{ letterSpacing: 1 }}>
                    {skill.toUpperCase()}
                  </Typography>
                </View>
              ))}
            </View>
          </View>

          {/* Portfolio Grid */}
          {talent.portfolio && talent.portfolio.length > 0 && (
            <View style={styles.section}>
              <Typography variant="label" bold color={theme.colors.gray[500]} style={styles.sectionTitle}>CINEMATIC PORTFOLIO</Typography>
              <View style={styles.portfolioGrid}>
                {talent.portfolio.map((img, idx) => (
                  <View key={idx} style={[styles.portfolioItem, idx === 0 && styles.portfolioLarge]}>
                    <Image source={{ uri: img }} style={styles.portfolioImg} />
                    <LinearGradient
                      colors={['transparent', 'rgba(0,0,0,0.6)']}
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
              onPress={async () => {
                const convId = await messageService.getOrCreateConversation(talent.id);
                if (convId) {
                  navigation.navigate('Chat', { conversationId: convId, name: talent.name, avatar: talent.avatar });
                }
              }}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
            <Button
              title="REQUEST BOOKING"
              style={styles.primaryBtn}
              textStyle={{ color: theme.colors.void, fontWeight: 'bold', letterSpacing: 2 }}
            />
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
  heroWrap: {
    height: verticalScale(500),
    backgroundColor: '#020202',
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
    borderRadius: theme.roundness.none,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  heroText: {
    position: 'absolute',
    bottom: verticalScale(30),
    left: scale(25),
    right: scale(25),
  },
  talentName: {
    fontSize: scale(32),
    letterSpacing: -0.5,
    fontFamily: theme.fonts.display,
  },
  verifyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
  },
  verifiedBadge: {
    backgroundColor: theme.colors.tvGreen,
    borderRadius: scale(10),
    width: scale(20),
    height: scale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(6),
  },
  category: {
    letterSpacing: 2,
    fontSize: scale(12),
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: scale(10),
  },
  mainContent: {
    paddingHorizontal: scale(25),
    paddingTop: verticalScale(10),
  },
  statsBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: theme.roundness.none,
    paddingVertical: verticalScale(20),
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.15)',
    marginTop: verticalScale(10),
    ...theme.elevation.sm,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: '50%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignSelf: 'center',
  },
  section: {
    marginTop: verticalScale(40),
  },
  sectionTitle: {
    letterSpacing: 2,
    marginBottom: verticalScale(18),
    fontSize: scale(10),
    fontFamily: theme.fonts.bold,
  },
  bioText: {
    lineHeight: verticalScale(26),
    fontSize: scale(15),
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(10),
    marginTop: verticalScale(20),
  },
  skillBadge: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    backgroundColor: 'rgba(34,197,94,0.05)',
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: 'rgba(34,197,94,0.3)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(6),
  },
  skillDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.tvGreen,
  },
  portfolioGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(12),
  },
  portfolioItem: {
    width: (CONTENT_WIDTH - scale(62)) / 2,
    height: verticalScale(180),
    borderRadius: theme.roundness.none,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.15)',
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
  },
  footerContainer: {
    backgroundColor: 'rgba(2,2,2,0.85)',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  footer: {
    paddingVertical: verticalScale(20),
    paddingHorizontal: scale(25),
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
  primaryBtn: {
    flex: 1,
    height: scale(56),
    backgroundColor: theme.colors.tvGreen,
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: theme.colors.black,
  },
});
