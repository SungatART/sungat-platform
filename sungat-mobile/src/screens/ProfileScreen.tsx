import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../types';
import { theme } from '../theme';
import { scale, verticalScale } from '../utils/responsive';
import { Typography, Button, Layout, ConsistencyTracker, Card } from '../components';
import { useAuth } from '../context/AuthContext';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function ProfileScreen({ navigation }: Props) {
  const { user, profile, signOut } = useAuth();

  const menuItems: {
    id: string;
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
    screen?: 'EditProfile' | 'PortfolioManagement' | 'IdentityVerification' | 'Notifications' | 'Contracts' | 'Payments' | 'MyApplications' | 'SocialConnections';
    isVerified?: boolean;
    color: string;
  }[] = [
      { id: '1', title: 'Professional Identity', icon: 'person-outline', screen: 'EditProfile', color: theme.colors.electricBlue },
      { id: '2', title: 'Asset Portfolio', icon: 'images-outline', screen: 'PortfolioManagement', color: theme.colors.tvGreen },
      { id: '3', title: 'Social Integration', icon: 'share-social-outline', screen: 'SocialConnections', color: theme.colors.talentPurple },
      { id: '4', title: 'Live Applications', icon: 'briefcase-outline', screen: 'MyApplications', color: theme.colors.electricBlue },
      { id: '5', title: 'Secure Contracts', icon: 'document-text-outline', screen: 'Contracts', color: theme.colors.tvGreen },
      { id: '6', title: 'Financial Vault', icon: 'wallet-outline', screen: 'Payments', color: theme.colors.talentPurple },
      { id: '7', title: 'Verification Hub', icon: 'shield-checkmark-outline', screen: 'IdentityVerification', color: theme.colors.tvGreen },
      { id: '8', title: 'Communications', icon: 'notifications-outline', screen: 'Notifications', color: theme.colors.gray[400] },
    ];

  return (
    <Layout style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} bounces={true}>
        <View style={styles.heroSection}>
          <LinearGradient
            colors={[theme.colors.void, theme.colors.cinema]}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView edges={['top']} style={styles.header}>
            <View>
              <Typography variant="h3" color={theme.colors.white} bold style={styles.headerTitle}>SUNGAT STUDIO</Typography>
              <Typography variant="caption" color={theme.colors.gray[500]} style={{ letterSpacing: 2 }}>MEMBER SINCE 2024</Typography>
            </View>
            <TouchableOpacity style={styles.settingsBtn} onPress={() => navigation.navigate('EditProfile')}>
              <Ionicons name="settings-outline" size={scale(22)} color={theme.colors.white} />
            </TouchableOpacity>
          </SafeAreaView>

          <View style={styles.profileInfo}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: profile?.avatar_url || user?.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' }}
                style={styles.avatar}
              />
              <TouchableOpacity style={styles.avatarEdit} activeOpacity={0.8} onPress={() => navigation.navigate('EditProfile')}>
                <View style={styles.editButton}>
                  <Ionicons name="camera" size={scale(16)} color={theme.colors.void} />
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Typography variant="h1" color={theme.colors.white} bold style={styles.nameText}>
                {profile?.full_name || user?.user_metadata?.full_name || 'Artiste'}
              </Typography>
              <Ionicons name="checkmark-circle" size={scale(18)} color={theme.colors.tvGreen} />
            </View>
            <Typography variant="body" color={theme.colors.gray[400]} style={styles.role}>
              {profile?.role?.toUpperCase().replace('_', ' ') || 'TALENT'} • {profile?.city?.toUpperCase() || 'MODERN ARTIST'}
            </Typography>

            <View style={styles.statsBar}>
              <View style={styles.statItem}>
                <Typography variant="h3" color={theme.colors.white} bold>24</Typography>
                <Typography variant="label" color={theme.colors.gray[600]} bold>PROJECTS</Typography>
              </View>
              <View style={styles.statLine} />
              <View style={styles.statItem}>
                <Typography variant="h3" color={theme.colors.white} bold>4.9</Typography>
                <Typography variant="label" color={theme.colors.gray[600]} bold>RATING</Typography>
              </View>
              <View style={styles.statLine} />
              <View style={styles.statItem}>
                <Typography variant="h3" color={theme.colors.white} bold>5K</Typography>
                <Typography variant="label" color={theme.colors.gray[600]} bold>FOLLOWS</Typography>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.mainContent}>
          <ConsistencyTracker streak={12} isRisingStar={true} />

          <Card style={styles.walletPreview} variant="elevated" onPress={() => navigation.navigate('Payments')}>
            <View>
              <Typography variant="label" color={theme.colors.gray[500]} bold style={{ letterSpacing: 1 }}>ACTIVE BALANCE</Typography>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: verticalScale(4) }}>
                <Typography variant="caption" bold color={theme.colors.tvGreen}>PKR</Typography>
                <Typography variant="h1" bold color={theme.colors.white}>45,000</Typography>
              </View>
            </View>
            <TouchableOpacity style={styles.withdrawBtn} onPress={() => navigation.navigate('Withdraw', { method: 'easypaisa' })}>
              <Typography variant="caption" color={theme.colors.void} bold style={{ letterSpacing: 1 }}>WITHDRAW</Typography>
            </TouchableOpacity>
          </Card>

          <View style={styles.menuSection}>
            <Typography variant="label" style={styles.sectionTitle}>STUDIO MANAGEMENT</Typography>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                activeOpacity={0.7}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onPress={() => item.screen && (navigation.navigate as any)(item.screen)}
              >
                <View style={[styles.menuIconBox, { backgroundColor: item.color + '15', borderColor: item.color + '30' }]}>
                  <Ionicons name={item.icon} size={scale(20)} color={item.color} />
                </View>
                <Typography variant="body" bold color={theme.colors.gray[200]} style={styles.menuText}>{item.title}</Typography>
                <Ionicons name="chevron-forward" size={scale(18)} color={theme.colors.gray[700]} />
              </TouchableOpacity>
            ))}
          </View>

          <Button
            title="EXIT STUDIO"
            variant="outline"
            onPress={signOut}
            style={styles.logoutBtn}
            textStyle={{ color: theme.colors.recordRed }}
          />

          <Typography variant="caption" color={theme.colors.gray[700]} style={styles.versionText}>
            SUNGAT PLATFORM V2.0.4 • STUDIO EDITION
          </Typography>
        </View>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020202',
  },
  scrollContent: {
    paddingBottom: verticalScale(100),
  },
  heroSection: {
    paddingBottom: verticalScale(40),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(25),
    paddingVertical: verticalScale(15),
  },
  headerTitle: {
    letterSpacing: 2,
    fontSize: scale(14),
    fontFamily: theme.fonts.bold,
  },
  settingsBtn: {
    width: scale(44),
    height: scale(44),
    borderRadius: theme.roundness.none,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  profileInfo: {
    alignItems: 'center',
    marginTop: verticalScale(20),
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: verticalScale(20),
  },
  avatar: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  avatarEdit: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  editButton: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: theme.colors.tvGreen,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#020202',
  },
  nameText: {
    fontSize: scale(24),
    letterSpacing: -0.5,
  },
  role: {
    marginTop: verticalScale(4),
    letterSpacing: 1,
    fontSize: scale(11),
  },
  statsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(30),
    paddingHorizontal: scale(30),
    gap: scale(15),
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLine: {
    width: 1,
    height: verticalScale(20),
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  mainContent: {
    marginTop: verticalScale(-20),
  },
  walletPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: scale(20),
    marginHorizontal: scale(25),
    marginTop: verticalScale(15),
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    ...theme.elevation.md,
  },
  withdrawBtn: {
    backgroundColor: theme.colors.tvGreen,
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(8),
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: theme.colors.black,
  },
  menuSection: {
    marginTop: verticalScale(35),
    paddingHorizontal: scale(25),
  },
  sectionTitle: {
    letterSpacing: 2,
    color: theme.colors.gray[600],
    marginBottom: verticalScale(20),
    fontFamily: theme.fonts.bold,
    fontSize: scale(10),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
    padding: scale(12),
    borderRadius: theme.roundness.none,
    marginBottom: verticalScale(10),
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  menuIconBox: {
    width: scale(42),
    height: scale(42),
    borderRadius: theme.roundness.none,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(15),
    borderWidth: 2,
  },
  menuText: {
    flex: 1,
    fontSize: scale(14),
  },
  logoutBtn: {
    marginTop: verticalScale(30),
    marginHorizontal: scale(25),
    height: verticalScale(50),
    borderRadius: theme.roundness.none,
    borderWidth: 2,
    borderColor: theme.colors.recordRed + '60',
  },
  versionText: {
    textAlign: 'center',
    marginTop: verticalScale(30),
    letterSpacing: 1,
    fontSize: scale(9),
  },
});
