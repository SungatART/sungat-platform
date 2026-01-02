import { useState } from 'react';
import { Mail, Phone, MapPin, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { logger } from '../lib/logger';
import { Spotlight } from './Spotlight';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const { error: submitError } = await supabase.from('inquiries').insert({
        user_id: user?.id || null,
        name,
        email,
        phone: phone || null,
        subject,
        message,
        status: 'new',
      });

      if (submitError) throw submitError;

      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err) {
      logger.error('Error submitting inquiry:', err, 'ContactPage');
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24 font-body text-white relative overflow-hidden">
      <Spotlight className="absolute inset-0 pointer-events-none" size={1400} color="rgba(212, 175, 55, 0.03)">
        <div />
      </Spotlight>

      {/* Background Ornaments */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-brand-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-zinc-900 blur-[100px] rounded-full" />
      </div>

      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8 shadow-2xl"
        >
          <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">Global Helpdesk</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-12 tracking-tighter leading-[0.8] uppercase"
        >
          Get in <br />
          <span className="text-brand-gold italic">Touch</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-500 max-w-2xl font-medium leading-relaxed uppercase tracking-tight"
        >
          Orchestrate your next creative move. Our team is standing by to
          <span className="text-white italic"> accelerate your production pipeline.</span>
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          {/* Info Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          >
            {[
              { icon: Mail, label: 'Email Protocol', value: 'info@sungat.art', color: 'brand-gold' },
              { icon: Phone, label: 'Voice Support', value: '+92 21 3555 0123', color: 'gray-400' },
              { icon: MapPin, label: 'Field Office', value: 'Al Mariam Arcade, Karachi', color: 'gray-400' }
            ].map((info, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group p-10 bg-zinc-950/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] hover:border-brand-gold/30 transition-all duration-500 shadow-2xl text-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-16 h-16 bg-brand-gold/10 text-brand-gold rounded-2xl flex items-center justify-center border border-brand-gold/20 mx-auto mb-10 group-hover:bg-brand-gold group-hover:text-black transition-all duration-500">
                  <info.icon className="w-8 h-8" />
                </div>
                <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-4 italic">{info.label}</h4>
                <p className="text-xl font-black tracking-tight text-white uppercase group-hover:text-brand-gold transition-colors">{info.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-12 bg-zinc-950/40 backdrop-blur-3xl p-12 md:p-24 border border-white/5 rounded-[4rem] shadow-2xl relative overflow-hidden group/form"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />

            <div className="mb-20">
              <h3 className="text-4xl sm:text-6xl font-black mb-6 tracking-tighter uppercase flex items-center gap-6">
                Send a Message
                <MessageSquare className="w-12 h-12 text-brand-gold/30" />
              </h3>
              <p className="text-gray-500 font-medium uppercase tracking-wider text-xs">Initialize a secure communication channel with our headquarters.</p>
            </div>

            {success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-16 p-10 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold rounded-3xl font-black uppercase tracking-widest text-center shadow-xl backdrop-blur-md italic"
              >
                Signal Received Successfully. Synchronizing shortly.
              </motion.div>
            )}

            {error && (
              <div className="mb-16 p-10 bg-red-500/10 border border-red-500/20 text-red-400 rounded-3xl font-black uppercase tracking-widest text-center shadow-xl backdrop-blur-md">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] italic ml-1">01. Identity</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-8 py-8 bg-black border border-white/5 rounded-3xl text-white placeholder-gray-800 focus:border-brand-gold/40 outline-none transition-all shadow-inner text-xl font-black uppercase"
                    placeholder="Full Name"
                    required
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] italic ml-1">02. Communication</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-8 py-8 bg-black border border-white/5 rounded-3xl text-white placeholder-gray-800 focus:border-brand-gold/40 outline-none transition-all shadow-inner text-xl font-black uppercase"
                    placeholder="Email Address"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] italic ml-1">03. Voice Signal (Optional)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-8 py-8 bg-black border border-white/5 rounded-3xl text-white placeholder-gray-800 focus:border-brand-gold/40 outline-none transition-all shadow-inner text-xl font-black"
                    placeholder="+92..."
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] italic ml-1">04. Intent</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-8 py-8 bg-black border border-white/5 rounded-3xl text-white placeholder-gray-800 focus:border-brand-gold/40 outline-none transition-all shadow-inner text-xl font-black uppercase"
                    placeholder="Message Subject"
                    required
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] italic ml-1">05. Support Matrix</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  className="w-full px-8 py-8 bg-black border border-white/5 rounded-[2.5rem] text-white placeholder-gray-800 focus:border-brand-gold/40 outline-none transition-all shadow-inner resize-none text-xl font-black uppercase"
                  placeholder="Describe your inquiry..."
                  required
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={loading}
                className="w-full p-12 bg-white text-black rounded-[2rem] font-black text-2xl tracking-tighter uppercase italic hover:bg-brand-gold transition-all shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-between group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 group-hover:text-black transition-colors duration-500">
                  {loading ? 'Transmitting...' : 'Dispatch Signal'}
                </span>
                <ArrowRight className="w-12 h-12 relative z-10 group-hover:translate-x-4 transition-all duration-500" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
