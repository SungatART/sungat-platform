
import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip } from 'lucide-react';

import { MessageAttachment } from '../../types';

interface MessageInputProps {
    onSendMessage: (content: string, attachments?: MessageAttachment[]) => Promise<void>;
    disabled?: boolean;
}

export function MessageInput({ onSendMessage, disabled }: MessageInputProps) {
    const [message, setMessage] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [isSending, setIsSending] = useState(false);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
        }
    }, [message]);

    const handleSend = async () => {
        if (!message.trim() || isSending) return;

        setIsSending(true);
        try {
            await onSendMessage(message.trim());
            setMessage('');
            // Reset height
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        } catch (error) {
            console.error('Failed to send message', error);
        } finally {
            setIsSending(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-end gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-100 transition-all">
                <button
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-200"
                    disabled={disabled}
                    aria-label="Add attachment"
                >
                    <Paperclip className="w-5 h-5" />
                </button>

                <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message..."
                    className="flex-1 max-h-[120px] bg-transparent border-none focus:ring-0 p-2 text-gray-900 placeholder-gray-400 resize-none overflow-y-auto min-h-[40px]"
                    rows={1}
                    disabled={disabled || isSending}
                    aria-label="Message input"
                />

                <button
                    onClick={handleSend}
                    disabled={!message.trim() || disabled || isSending}
                    aria-label="Send message"
                    className={`p-2 rounded-full transition-all duration-200 ${message.trim() && !isSending
                        ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:scale-105 active:scale-95'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    <Send className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
