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
    color?: string;
  }[] = [
      { id: '1', title: 'Professional Info', icon: 'person-outline', screen: 'EditProfile', color: '#4A90E2' },
      { id: '2', title: 'Portfolios & Media', icon: 'images-outline', screen: 'PortfolioManagement', color: '#50E3C2' },
      { id: '3', title: 'Social Connections', icon: 'share-social-outline', screen: 'SocialConnections', color: '#E1306C' },
      { id: '4', title: 'My Applications', icon: 'briefcase-outline', screen: 'MyApplications', color: '#F5A623' },
      { id: '5', title: 'My Contracts', icon: 'document-text-outline', screen: 'Contracts', color: '#D0021B' },
      { id: '6', title: 'Wallet & Payments', icon: 'wallet-outline', screen: 'Payments', color: '#7ED321' },
      { id: '7', title: 'Identity Verification', icon: 'shield-checkmark-outline', screen: 'IdentityVerification', color: '#9013FE' },
      { id: '8', title: 'Notifications', icon: 'notifications-outline', screen: 'Notifications', color: '#4A4A4A' },
    ];

  return (
    <Layout>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} bounces={true}>
        <View style={styles.heroSection}>
          <LinearGradient
            colors={[theme.colors.black, '#1A1A1A']}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView edges={['top']} style={styles.header}>
            <View>
              <Typography variant="h3" color={theme.colors.white} bold style={styles.headerTitle}>SUNGAT STUDIO</Typography>
              <Typography variant="caption" color={theme.colors.gray[500]} style={{ letterSpacing: 1 }}>MEMBER SINCE 2025</Typography>
            </View>
            <TouchableOpacity style={styles.settingsBtn} onPress={() => navigation.navigate('EditProfile')}>
              <Ionicons name="settings-outline" size={scale(24)} color={theme.colors.white} />
            </TouchableOpacity>
          </SafeAreaView>

          <View style={styles.profileInfo}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: profile?.avatar_url || user?.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' }}
                style={styles.avatar}
              />
              <TouchableOpacity style={styles.avatarEdit} activeOpacity={0.8} onPress={() => navigation.navigate('EditProfile')}>
                <LinearGradient colors={[theme.colors.brand.gold, '#D4AF37']} style={styles.editGradient}>
                  <Ionicons name="camera" size={scale(16)} color={theme.colors.white} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Typography variant="h1" color={theme.colors.white} bold>{profile?.full_name || user?.user_metadata?.full_name || 'Artiste'}</Typography>
              <Ionicons name="checkmark-sharp" size={scale(18)} color={theme.colors.brand.gold} />
            </View>
            <Typography variant="body" color={theme.colors.gray[400]} style={styles.role}>
              {profile?.role?.toUpperCase().replace('_', ' ') || 'TALENT'} • {profile?.city?.toUpperCase() || 'PAKISTAN'}
            </Typography>

            <View style={styles.statsBar}>
              <View style={styles.statItem}>
                <Typography variant="h3" color={theme.colors.white} bold>24</Typography>
                <Typography variant="label" color={theme.colors.gray[500]}>PROJECTS</Typography>
              </View>
              <View style={styles.statLine} />
              <View style={styles.statItem}>
                <Typography variant="h3" color={theme.colors.white} bold>4.9</Typography>
                <Typography variant="label" color={theme.colors.gray[500]}>RATING</Typography>
              </View>
              <View style={styles.statLine} />
              <View style={styles.statItem}>
                <Typography variant="h3" color={theme.colors.white} bold>5K</Typography>
                <Typography variant="label" color={theme.colors.gray[500]}>FOLLOWS</Typography>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.mainContent}>
          <ConsistencyTracker streak={12} isRisingStar={true} />

          <Card style={styles.walletPreview} variant="brutal" onPress={() => navigation.navigate('Payments')}>
            <View>
              <Typography variant="label" color={theme.colors.gray[500]} bold>TOTAL EARNINGS</Typography>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
                <Typography variant="caption" bold color={theme.colors.black}>PKR</Typography>
                <Typography variant="h1" bold>45,000</Typography>
              </View>
            </View>
            <TouchableOpacity style={styles.withdrawBtn} onPress={() => navigation.navigate('Withdraw', { method: 'easypaisa' })}>
              <Typography variant="caption" color={theme.colors.white} bold>WITHDRAW</Typography>
            </TouchableOpacity>
          </Card>

          <View style={styles.menuGrid}>
            <Typography variant="label" style={styles.sectionTitle}>STUDIO MANAGEMENT</Typography>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuCard}
                activeOpacity={0.7}
                onPress={() => item.screen && navigation.navigate(item.screen as keyof RootStackParamList)}
              >
                <View style={[styles.menuIconCircle, { backgroundColor: item.color + '15' }]}>
                  <Ionicons name={item.icon} size={scale(22)} color={item.color} />
                </View>
                <Typography variant="body" bold color={theme.colors.black} style={styles.menuText}>{item.title}</Typography>
                <Ionicons name="arrow-forward" size={scale(16)} color={theme.colors.gray[300]} />
              </TouchableOpacity>
            ))}
          </View>

          <Button
            title="EXIT STUDIO"
            variant="outline"
            onPress={signOut}
            style={styles.logoutBtn}
          />

          <Typography variant="caption" color={theme.colors.gray[300]} style={styles.versionText}>
            SUNGAT v2.5.0 • PREMIUM EDITION
          </Typography>
        </View>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: verticalScale(100),
  },
  heroSection: {
    paddingBottom: verticalScale(40),
    backgroundColor: theme.colors.black,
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
  },
  settingsBtn: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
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
    width: scale(120),
    height: scale(120),
    borderRadius: scale(60),
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  avatarEdit: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  editGradient: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: theme.colors.black,
  },
  role: {
    marginTop: verticalScale(5),
    letterSpacing: 1,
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
    height: verticalScale(25),
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  mainContent: {
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    marginTop: verticalScale(-30),
    paddingHorizontal: scale(25),
    paddingTop: verticalScale(30),
  },
  walletPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: scale(20),
    marginTop: verticalScale(25),
    backgroundColor: theme.colors.gray[50],
    borderRadius: scale(25),
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
  },
  withdrawBtn: {
    backgroundColor: theme.colors.black,
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(10),
    borderRadius: scale(12),
  },
  menuGrid: {
    marginTop: verticalScale(35),
  },
  sectionTitle: {
    letterSpacing: 2,
    color: theme.colors.gray[400],
    marginBottom: verticalScale(20),
    marginLeft: scale(5),
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    padding: scale(15),
    borderRadius: scale(20),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: theme.colors.gray[50],
  },
  menuIconCircle: {
    width: scale(46),
    height: scale(46),
    borderRadius: scale(15),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(15),
  },
  menuText: {
    flex: 1,
    fontSize: scale(15),
  },
  logoutBtn: {
    marginTop: verticalScale(40),
    height: verticalScale(55),
  },
  versionText: {
    textAlign: 'center',
    marginTop: verticalScale(30),
    letterSpacing: 1,
  },
});
