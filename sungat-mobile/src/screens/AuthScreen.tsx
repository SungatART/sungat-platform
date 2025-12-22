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
      // For mobile signup, we'll default to client role for now 
      // as the simple signup doesn't have a role selector yet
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
        source={{ uri: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1600' }}
        style={StyleSheet.absoluteFill}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.6)', theme.colors.black]}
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
                <Logo variant="gold" size={scale(180)} style={styles.logoContainer} />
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
                    placeholderTextColor="rgba(255,255,255,0.2)"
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
                    placeholderTextColor="rgba(255,255,255,0.2)"
                  />
                </View>

                <TouchableOpacity style={styles.forgotBtn}>
                  <Typography variant="caption" color={theme.colors.brand.gold} bold>FORGOT ACCESS?</Typography>
                </TouchableOpacity>

                <Button
                  title={isLogin ? "ENTER STUDIO" : "CREATE PROFILE"}
                  variant="secondary"
                  onPress={handleAuth}
                  loading={authLoading}
                  style={styles.authBtn}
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
                    <Ionicons name="logo-google" size={24} color={theme.colors.white} />
                    <Typography variant="body" bold color={theme.colors.white}>GOOGLE</Typography>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.socialBtn}
                    onPress={() => handleSocialAuth('facebook')}
                  >
                    <Ionicons name="logo-facebook" size={24} color={theme.colors.white} />
                    <Typography variant="body" bold color={theme.colors.white}>FACEBOOK</Typography>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={[styles.switchBtn, { marginTop: verticalScale(30) }]}
                  onPress={() => setIsLogin(!isLogin)}
                >
                  <Typography variant="body" color={theme.colors.gray[300]}>
                    {isLogin ? "DON'T HAVE AN ACCOUNT? " : "ALREADY A MEMBER? "}
                    <Typography bold color={theme.colors.white}>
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
    paddingHorizontal: scale(30),
  },
  mainWide: {
    width: CONTENT_WIDTH,
    alignSelf: 'center',
  },
  topSection: {
    alignItems: 'center',
    marginBottom: verticalScale(50),
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: verticalScale(30),
  },
  logo: {
    width: scale(160),
    height: scale(45),
    resizeMode: 'contain',
  },
  logoLine: {
    width: scale(40),
    height: 2,
    backgroundColor: theme.colors.brand.gold,
    marginTop: verticalScale(10),
  },
  title: {
    letterSpacing: 3,
    textAlign: 'center',
    fontSize: scale(24),
  },
  subtitle: {
    marginTop: verticalScale(10),
    textAlign: 'center',
    letterSpacing: 1,
  },
  form: {
    width: '100%',
  },
  inputBox: {
    gap: verticalScale(8),
  },
  label: {
    letterSpacing: 1.5,
    marginLeft: scale(5),
  },
  input: {
    height: verticalScale(60),
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(255,255,255,0.1)',
    color: theme.colors.white,
    borderRadius: scale(15),
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: verticalScale(10),
    marginBottom: verticalScale(30),
  },
  authBtn: {
    height: verticalScale(65),
    borderRadius: scale(15),
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: verticalScale(30),
    gap: scale(15),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  dividerText: {
    letterSpacing: 2,
  },
  switchBtn: {
    alignItems: 'center',
  },
  socialRow: {
    flexDirection: 'row',
    gap: scale(15),
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScale(60),
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: scale(15),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    gap: scale(10),
  },
});
