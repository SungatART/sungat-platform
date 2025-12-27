import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, LocationProfile } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Button, Layout } from '../components';
import { locationService } from '../services/locationService';
import { messageService } from '../services/messageService';

type Props = NativeStackScreenProps<RootStackParamList, 'LocationDetail'>;

export default function LocationDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const [location, setLocation] = useState<LocationProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchLocation = useCallback(async () => {
    try {
      const data = await locationService.getById(id);
      setLocation(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  if (loading) {
    return (
      <Layout>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.brand.gold} />
        </View>
      </Layout>
    );
  }

  if (!location) {
    return (
      <Layout>
        <SafeAreaView style={styles.errorContainer}>
          <Typography variant="body">Location not found.</Typography>
          <Button title="Back" onPress={() => navigation.goBack()} style={{ marginTop: 20 }} />
        </SafeAreaView>
      </Layout>
    );
  }

  return (
    <Layout>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroWrap}>
          <Image
            source={{ uri: location.images[0] }}
            style={styles.cover}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(0,0,0,0.8)']}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView style={styles.navBar} edges={['top']}>
            <TouchableOpacity style={styles.navBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navBtn}>
              <Ionicons name="heart-outline" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
          </SafeAreaView>

          <View style={styles.heroInfo}>
            <View style={styles.verifyRow}>
              <Typography variant="h1" color={theme.colors.white} bold>{location.name.toUpperCase()}</Typography>
              {location.verified && <Ionicons name="checkmark-done-circle" size={scale(20)} color={theme.colors.accent.blue} />}
            </View>
            <Typography variant="label" color={theme.colors.brand.gold} bold style={styles.type}>
              {location.type.toUpperCase()} • {location.location.toUpperCase()}
            </Typography>
          </View>
        </View>

        <View style={styles.mainContent}>
          <View style={styles.headerRow}>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={scale(16)} color={theme.colors.brand.gold} />
              <Typography variant="body" bold style={styles.ratingText}>{location.rating}</Typography>
              <Typography variant="caption" color={theme.colors.gray[400]} style={{ marginLeft: 5 }}>(48 reviews)</Typography>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Typography variant="h3" bold>{location.capacity.split(' ')[0]}</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>CAPACITY</Typography>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Typography variant="h3" bold>AC</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>CLIMATE</Typography>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Typography variant="h3" bold>YES</Typography>
              <Typography variant="label" color={theme.colors.gray[400]}>PARKING</Typography>
            </View>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionTitle}>THE SPACE</Typography>
            <Typography variant="body" color={theme.colors.gray[600]} style={styles.description}>
              {location.description}
            </Typography>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionTitle}>AMENITIES</Typography>
            <View style={styles.amenitiesGrid}>
              {location.amenities.map((amenity, idx) => (
                <View key={idx} style={styles.amenityBadge}>
                  <Typography variant="caption" bold color={theme.colors.black}>{amenity.toUpperCase()}</Typography>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Typography variant="label" bold style={styles.sectionTitle}>GALLERY</Typography>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.galleryScroll} contentContainerStyle={styles.galleryInner}>
              {location.images.map((img, idx) => (
                <View key={idx} style={styles.galleryItem}>
                  <Image source={{ uri: img }} style={styles.galleryImg} />
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.3)']}
                    style={StyleSheet.absoluteFill}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footerWrapper}>
        <SafeAreaView edges={['bottom']} style={styles.footerContainer}>
          <View style={styles.footer}>
            <View style={styles.priceContainer}>
              <Typography variant="h2" bold>{location.priceRange}</Typography>
              <Typography variant="label" color={theme.colors.gray[500]} style={{ letterSpacing: 1 }}>BASE RATE / DAY</Typography>
            </View>
            <TouchableOpacity
              style={styles.messageBtn}
              onPress={async () => {
                const convId = await messageService.getOrCreateConversation(id);
                if (convId) {
                  navigation.navigate('Chat', { conversationId: convId, name: location.name, avatar: location.images[0] });
                }
              }}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={scale(24)} color={theme.colors.black} />
            </TouchableOpacity>
            <Button
              title="BOOK LOCATION"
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
    height: verticalScale(400),
    backgroundColor: theme.colors.black,
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  navBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: scale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  heroInfo: {
    position: 'absolute',
    bottom: verticalScale(50),
    left: scale(25),
    right: scale(25),
  },
  verifyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  mainContent: {
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    marginTop: verticalScale(-40),
    backgroundColor: theme.colors.white,
    paddingHorizontal: scale(25),
    paddingTop: verticalScale(35),
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  type: {
    marginTop: verticalScale(8),
    letterSpacing: 1,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.gray[50],
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
  },
  ratingText: {
    marginLeft: scale(6),
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: theme.colors.gray[50],
    borderRadius: scale(25),
    paddingVertical: verticalScale(20),
    marginTop: verticalScale(30),
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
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
    marginBottom: verticalScale(15),
    letterSpacing: 2,
    color: theme.colors.gray[400],
  },
  description: {
    lineHeight: verticalScale(26),
    fontSize: scale(15),
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(10),
  },
  amenityBadge: {
    backgroundColor: theme.colors.gray[50],
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(10),
    borderRadius: scale(10),
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
  },
  galleryScroll: {
    marginHorizontal: scale(-25),
  },
  galleryInner: {
    paddingHorizontal: scale(25),
    gap: scale(15),
  },
  galleryItem: {
    width: scale(280),
    height: verticalScale(180),
    borderRadius: scale(20),
    overflow: 'hidden',
    backgroundColor: theme.colors.gray[100],
  },
  galleryImg: {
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
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[50],
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(25),
    paddingVertical: verticalScale(20),
    gap: scale(20),
  },
  priceContainer: {
    flex: 1,
  },
  primaryBtn: {
    flex: 1.5,
    height: scale(64),
    backgroundColor: theme.colors.black,
  },
  messageBtn: {
    width: scale(64),
    height: scale(64),
    borderRadius: theme.roundness.md,
    backgroundColor: theme.colors.gray[50],
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
  },
});
