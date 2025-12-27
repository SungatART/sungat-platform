import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Message } from '../types';
import { scale, verticalScale } from '../utils/responsive';
import { Typography } from '../components';
import { messageService, MessageRow } from '../services/messageService';
import { useAuth } from '../context/AuthContext';
import { RealtimePostgresInsertPayload } from '@supabase/supabase-js';

type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;

export default function ChatScreen({ route, navigation }: Props) {
  const { conversationId, name } = route.params;
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const flatListRef = useRef<FlatList>(null);

  const loadMessages = React.useCallback(async () => {
    setLoading(true);
    const history = await messageService.getMessages(conversationId);
    setMessages(history);
    setLoading(false);
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: false }), 200);
  }, [conversationId]);

  useEffect(() => {
    loadMessages();
    messageService.markAsRead(conversationId);

    const subscription = messageService.subscribeToMessages(conversationId, (payload: RealtimePostgresInsertPayload<MessageRow>) => {
      const newMessage = payload.new;
      if (newMessage && newMessage.conversation_id === conversationId) {
        setMessages(prev => {
          // Check if message already exists (e.g. from optimistic update)
          if (prev.find(m => m.id === newMessage.id)) return prev;

          return [...prev, {
            id: newMessage.id,
            senderId: newMessage.sender_id,
            conversationId: newMessage.conversation_id,
            content: newMessage.content,
            timestamp: newMessage.created_at,
            read: newMessage.is_read
          }];
        });

        // If message is from other participant, mark as read
        if (newMessage.sender_id !== user?.id) {
          messageService.markAsRead(conversationId);
        }

        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 200);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [conversationId, loadMessages, user?.id]);

  const handleSendMessage = async () => {
    if (!message.trim() || !user) return;

    const textToSend = message.trim();
    setMessage(''); // Clear input immediately for better UX

    // Note: We'll rely on the subscription or the response for the update
    // to avoid complex duplicate handling with optimistic updates for now,
    // or just add it optimistically and handle it in subscription.

    await messageService.sendMessage(conversationId, textToSend);
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMe = item.senderId === user?.id; // Assuming user.id matches senderId from DB

    // Format timestamp nicely
    const timeString = new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
      <View style={[styles.messageRow, isMe ? styles.myMessageRow : styles.otherMessageRow]}>
        {!isMe && (
          <View style={styles.chatAvatar}>
            <Typography variant="label" bold>{name.charAt(0)}</Typography>
          </View>
        )}
        <View style={[styles.messageBubble, isMe ? styles.myBubble : styles.otherBubble]}>
          <Typography
            variant="body"
            color={isMe ? theme.colors.white : theme.colors.black}
            style={styles.messageText}
          >
            {item.content}
          </Typography>
          <Typography
            variant="caption"
            color={isMe ? 'rgba(255, 255, 255, 0.6)' : theme.colors.gray[400]}
            style={[styles.timestamp, isMe && { textAlign: 'right' }]}
          >
            {timeString}
          </Typography>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={scale(24)} color={theme.colors.black} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Typography variant="h3">{name}</Typography>
          <Typography variant="caption" color={theme.colors.accent.greenText} bold>Online</Typography>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Ionicons name="call-outline" size={scale(22)} color={theme.colors.black} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={theme.colors.black} />
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? verticalScale(10) : 0}
      >
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachBtn}>
            <Ionicons name="add" size={scale(24)} color={theme.colors.gray[500]} />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
            multiline
            placeholderTextColor={theme.colors.gray[400]}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !message.trim() && styles.sendBtnDisabled]}
            onPress={handleSendMessage}
            disabled={!message.trim()}
          >
            <Ionicons name="send" size={scale(20)} color={theme.colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(10),
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[100],
  },
  backBtn: {
    padding: scale(5),
  },
  headerInfo: {
    flex: 1,
    marginLeft: scale(10),
  },
  callBtn: {
    padding: scale(8),
  },
  messageList: {
    padding: scale(20),
    paddingBottom: verticalScale(20),
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: verticalScale(15),
    maxWidth: '85%',
  },
  myMessageRow: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  otherMessageRow: {
    alignSelf: 'flex-start',
  },
  chatAvatar: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: theme.colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(10),
  },
  messageBubble: {
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(10),
    borderRadius: scale(20),
  },
  myBubble: {
    backgroundColor: theme.colors.black,
    borderBottomRightRadius: scale(4),
  },
  otherBubble: {
    backgroundColor: theme.colors.gray[50],
    borderBottomLeftRadius: scale(4),
  },
  messageText: {
    lineHeight: verticalScale(20),
  },
  timestamp: {
    marginTop: verticalScale(4),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(12),
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[100],
    backgroundColor: theme.colors.white,
  },
  attachBtn: {
    padding: scale(8),
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.gray[50],
    borderRadius: scale(20),
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(8),
    marginHorizontal: scale(10),
    fontSize: scale(14),
    maxHeight: verticalScale(100),
    color: theme.colors.black,
  },
  sendBtn: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: theme.colors.black,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnDisabled: {
    opacity: 0.5,
  },
});
