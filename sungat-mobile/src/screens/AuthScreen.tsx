import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground, useWindowDimensions, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme';
import { scale, verticalScale, CONTENT_WIDTH } from '../utils/responsive';
import { Button, Typography, Spotlight, Input, Logo } from '../components';
import { useAuth } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

export default function AuthScreen() {
  const { width } = useWindowDimensions();
  const isWideScreen = width > 768;
  const { signIn, signUp, signInWithOAuth, loading: authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (isLogin) {
      const { error } = await signIn(email, password);
      if (error) Alert.alert('Login Failed', error.message);
    } else {
      const { error } = await signUp(email, password, email.split('@')[0], 'client');
      if (error) Alert.alert('Sign Up Failed', error.message);
      else Alert.alert('Success', 'Please check your email for verification!');
    }
  };

  const handleSocialAuth = async (provider: 'google' | 'facebook') => {
    const { error } = await signInWithOAuth(provider);
    if (error) Alert.alert('Auth Failed', error.message);
  };

  return (
    <Spotlight>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1478720568477-152d9baf1df4?w=1600' }} // Cinematic camera/set photo
        style={StyleSheet.absoluteFill}
      >
        <LinearGradient
          colors={['rgba(2,2,2,0.4)', 'rgba(2,2,2,0.8)', '#020202']}
          style={StyleSheet.absoluteFill}
        />
      </ImageBackground>

      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={[styles.main, isWideScreen && styles.mainWide]}>
              <View style={styles.topSection}>
                <Logo size={scale(180)} style={styles.logoContainer} />
                <Typography variant="h1" color={theme.colors.white} bold style={styles.title}>
                  {isLogin ? 'WELCOME BACK' : 'START YOUR LEGACY'}
                </Typography>
                <Typography variant="body" color={theme.colors.gray[400]} style={styles.subtitle}>
                  {isLogin
                    ? 'The spotlight is waiting for you.'
                    : 'Join Pakistan\'s elite creative community.'}
                </Typography>
              </View>

              <View style={styles.form}>
                <View style={styles.inputBox}>
                  <Typography variant="label" bold color={theme.colors.gray[400]} style={styles.label}>STUDIO EMAIL</Typography>
                  <Input
                    placeholder="artist@sungat.pk"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={styles.input}
                    placeholderTextColor="rgba(148, 163, 184, 0.4)"
                  />
                </View>

                <View style={[styles.inputBox, { marginTop: 20 }]}>
                  <Typography variant="label" bold color={theme.colors.gray[400]} style={styles.label}>SECURE ACCESS</Typography>
                  <Input
                    placeholder="••••••••"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.input}
                    placeholderTextColor="rgba(148, 163, 184, 0.4)"
                  />
                </View>

                <TouchableOpacity style={styles.forgotBtn}>
                  <Typography variant="caption" color={theme.colors.tvGreen} bold>FORGOT ACCESS?</Typography>
                </TouchableOpacity>

                <Button
                  title={isLogin ? "ENTER STUDIO" : "CREATE PROFILE"}
                  onPress={handleAuth}
                  loading={authLoading}
                  style={styles.authBtn}
                  variant="primary"
                />

                <View style={[styles.divider, { marginVertical: verticalScale(20) }]}>
                  <View style={styles.dividerLine} />
                  <Typography variant="caption" color={theme.colors.gray[600]} style={styles.dividerText}>OR CONTINUE WITH</Typography>
                  <View style={styles.dividerLine} />
                </View>

                <View style={styles.socialRow}>
                  <TouchableOpacity
                    style={styles.socialBtn}
                    onPress={() => handleSocialAuth('google')}
                  >
                    <Ionicons name="logo-google" size={20} color={theme.colors.white} />
                    <Typography variant="body" bold color={theme.colors.white} style={{ fontSize: scale(12) }}>GOOGLE</Typography>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.socialBtn}
                    onPress={() => handleSocialAuth('facebook')}
                  >
                    <Ionicons name="logo-facebook" size={20} color={theme.colors.white} />
                    <Typography variant="body" bold color={theme.colors.white} style={{ fontSize: scale(12) }}>FACEBOOK</Typography>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={[styles.switchBtn, { marginTop: verticalScale(30) }]}
                  onPress={() => setIsLogin(!isLogin)}
                >
                  <Typography variant="body" color={theme.colors.gray[400]} style={{ fontSize: scale(13) }}>
                    {isLogin ? "DON'T HAVE AN ACCOUNT? " : "ALREADY A MEMBER? "}
                    <Typography bold color={theme.colors.tvGreen}>
                      {isLogin ? "JOIN NOW" : "LOGIN"}
                    </Typography>
                  </Typography>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Spotlight>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: verticalScale(40),
  },
  main: {
    paddingHorizontal: scale(25),
  },
  mainWide: {
    width: CONTENT_WIDTH,
    alignSelf: 'center',
  },
  topSection: {
    alignItems: 'center',
    marginBottom: verticalScale(40),
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: verticalScale(20),
  },
  title: {
    letterSpacing: 2,
    textAlign: 'center',
    fontSize: scale(28),
    fontFamily: theme.fonts.bold,
  },
  subtitle: {
    marginTop: verticalScale(8),
    textAlign: 'center',
    letterSpacing: 0.5,
    fontFamily: theme.fonts.medium,
  },
  form: {
    width: '100%',
  },
  inputBox: {
    gap: verticalScale(6),
  },
  label: {
    letterSpacing: 2,
    marginLeft: scale(4),
    fontSize: scale(10),
    opacity: 0.8,
  },
  input: {
    height: verticalScale(56),
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderColor: 'rgba(255,255,255,0.08)',
    color: theme.colors.white,
    borderRadius: theme.roundness.md,
    paddingHorizontal: scale(16),
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: verticalScale(12),
    marginBottom: verticalScale(25),
  },
  authBtn: {
    height: verticalScale(60),
    borderRadius: theme.roundness.md,
    backgroundColor: theme.colors.tvGreen,
    shadowColor: theme.colors.tvGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: verticalScale(25),
    gap: scale(12),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  dividerText: {
    letterSpacing: 2,
    fontSize: scale(10),
    fontFamily: theme.fonts.medium,
  },
  switchBtn: {
    alignItems: 'center',
  },
  socialRow: {
    flexDirection: 'row',
    gap: scale(12),
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScale(56),
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: theme.roundness.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    gap: scale(8),
  },
});
