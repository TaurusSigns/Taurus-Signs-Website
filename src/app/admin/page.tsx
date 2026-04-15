"use client";

import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, Save, X, Lock, LayoutGrid, 
  FileText, Image as ImageIcon, Settings as SettingsIcon, 
  Loader2, LogOut, Globe, Upload, Mail, MapPin, 
  MessageSquare, Shield, User, Key, RefreshCcw
} from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import AssetUpload from '@/components/admin/AssetUpload';
import { supabase } from '@/lib/supabase';
import { DEFAULT_SERVICES } from '@/data/defaults';

// --- Interfaces ---

interface Service {
  id: string;
  title: string;
  description: string;
  image_url: string;
}

interface GalleryImage {
  id: string;
  title: string;
  url: string;
  storage_path: string;
  category: string;
  created_at: string;
}

interface CompanySettings {
  contact_email: string;
  quote_recipient_email: string;
  phone_landline: string;
  phone_whatsapp: string;
  address_physical: string;
  facebook_url: string;
  about_text?: string;
  about_image_url?: string;
  about_subtitle?: string;
  about_title_top?: string;
  about_title_bottom?: string;
  show_about_badge?: boolean;
}

type MainTab = 'catalog' | 'gallery' | 'settings' | 'security';
type AuthView = 'login' | 'forgot' | 'reset';
type EditorTab = 'general' | 'media';

// --- Main Component ---

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authView, setAuthView] = useState<AuthView>('login');
  const [authLoading, setAuthLoading] = useState(true);
  const [activeMainTab, setActiveMainTab] = useState<MainTab>('catalog');
  const [loading, setLoading] = useState(false);
  const [activeSecurityTab, setActiveSecurityTab] = useState<'password' | 'maintenance'>('password');
  
  // Catalog State
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [activeEditorTab, setActiveEditorTab] = useState<EditorTab>('general');
  const [savingService, setSavingService] = useState(false);

  // Gallery State
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [newImage, setNewImage] = useState({ title: '', url: '', storage_path: '', category: 'Portfolio' });
  const [showGalleryUpload, setShowGalleryUpload] = useState(false);
  const [imageToDelete, setImageToDelete] = useState<GalleryImage | null>(null);
  const [deletingImage, setDeletingImage] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);
  const [deletingService, setDeletingService] = useState(false);

  // Settings State
  const [settings, setSettings] = useState<CompanySettings | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    async function checkUser() {
        const { data: { session } } = await supabase.auth.getSession();
        
        // Check if we are in a recovery flow
        const hash = window.location.hash;
        if (hash.includes('type=recovery')) {
            setAuthView('reset');
        }

        if (session) {
            setIsAuthenticated(true);
            fetchData();
        }
        setAuthLoading(false);
    }
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session) {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
        }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch Services
      const { data: dataSvc, error: errSvc } = await supabase.from('services').select('*').order('created_at', { ascending: true });
      if (errSvc) throw errSvc;
      setServices(dataSvc || []);

      // Fetch Gallery
      const { data: dataGal, error: errGal } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
      if (errGal) throw errGal;
      setImages(dataGal || []);

      // Fetch Settings
      const { data: dataSet, error: errSet } = await supabase.from('settings').select('*').single();
      if (errSet) throw errSet;
      setSettings(dataSet);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
        if (authView === 'reset') {
            const { error } = await supabase.auth.updateUser({ password: authPassword });
            if (error) throw error;
            alert("Password updated! You are now logged in.");
            setAuthView('login');
            setIsAuthenticated(true);
            fetchData();
        } else {
            const { error } = await supabase.auth.signInWithPassword({
                email: authEmail,
                password: authPassword,
            });
            if (error) throw error;
            setIsAuthenticated(true);
            fetchData();
        }
    } catch (err: unknown) {
        const error = err as { message?: string };
        console.error("Auth Error:", error);
        alert(error.message || "Authentication failed. If you just signed up, check your email for a confirmation link!");
    } finally {
        setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!authEmail) return alert("Please enter your email address.");
      setLoading(true);
      try {
          const { error } = await supabase.auth.resetPasswordForEmail(authEmail, {
              redirectTo: window.location.origin + '/admin',
          });
          if (error) throw error;
          alert("Password reset email sent! Please check your inbox.");
          setAuthView('login');
      } catch (err: unknown) {
          const error = err as { message?: string };
          alert(error.message || "Failed to send reset email.");
      } finally {
          setLoading(false);
      }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
  };

  // --- Service Actions ---

  const handleSaveService = async () => {
    if (!editingService || !editingService.title) return;
    setSavingService(true);
    
    // Auto-generate ID if missing
    const finalService = {
        ...editingService,
        id: editingService.id || editingService.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
    };

    try {
      const { error } = await supabase.from('services').upsert(finalService);
      if (error) throw error;
      setEditingService(null);
      fetchData();
    } catch {
      alert('Error saving service.');
    } finally {
      setSavingService(false);
    }
  };

  const handleDeleteService = async () => {
    if (!serviceToDelete) return;
    try {
      const { error } = await supabase.from('services').delete().eq('id', serviceToDelete.id);
      if (error) throw error;
      setServiceToDelete(null);
      fetchData();
    } catch {
      alert('Error deleting service.');
    } finally {
      setDeletingService(false);
    }
  };

  // --- Gallery Actions ---

  const handleUploadGallery = async () => {
    if (!newImage.url || !newImage.title) {
      alert("Please provide both a title and an image.");
      return;
    }
    if (images.length >= 40) {
      alert("Gallery limit reached (40 photos maximum).");
      return;
    }
    setUploadingImage(true);
    try {
      const { error } = await supabase.from('gallery').insert(newImage);
      if (error) throw error;
      setNewImage({ title: '', url: '', storage_path: '', category: 'Portfolio' });
      setShowGalleryUpload(false);
      fetchData();
    } catch (err) {
      alert(`Gallery Upload Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleDeleteGallery = async () => {
    if (!imageToDelete) return;
    setDeletingImage(true);
    try {
      // 1. Delete from storage if it and path exists
      if (imageToDelete.storage_path) {
        const { error: storageError } = await supabase.storage.from('gallery').remove([imageToDelete.storage_path]);
        if (storageError) console.warn("Storage removal warning:", storageError);
      }

      // 2. Delete from database
      const { error: dbError } = await supabase.from('gallery').delete().eq('id', imageToDelete.id);
      if (dbError) throw dbError;
      
      setImageToDelete(null);
      fetchData();
    } catch (err) {
      alert(`Error deleting image: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setDeletingImage(false);
    }
  };

  // --- Settings Actions ---

  const handleSaveSettings = async () => {
    if (!settings) return;
    setSavingSettings(true);
    try {
      const { error } = await supabase
        .from('settings')
        .upsert({ id: '00000000-0000-0000-0000-000000000000', ...settings });
      
      if (error) throw error;
      
      alert("Success: Company details updated.");
      fetchData();
    } catch (err) {
      alert("Settings Sync Error: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setSavingSettings(false);
    }
  };

  const handleUpdatePassword = async (newPassword: string) => {
    if (!newPassword || newPassword.length < 6) return alert("Password must be at least 6 characters.");
    setLoading(true);
    try {
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) throw error;
        alert("Password updated successfully.");
    } catch (err: unknown) {
        const error = err as { message?: string };
        alert(error.message || "Failed to update password");
    } finally {
        setLoading(false);
    }
  };

  const handleResetServices = async () => {
    if (!confirm("Are you sure? This will delete all custom services and restore the original 11 categories.")) return;
    setLoading(true);
    try {
        // Clear all
        const { error: delError } = await supabase.from('services').delete().neq('id', '00000000-0000-0000-0000-000000000000');
        if (delError) throw delError;

        // Insert defaults
        const { error: insError } = await supabase.from('services').insert(DEFAULT_SERVICES);
        if (insError) throw insError;

        alert("Services restored to factory default.");
        fetchData();
    } catch (err: unknown) {
        const error = err as { message?: string };
        alert("Reset failed: " + error.message);
    } finally {
        setLoading(false);
    }
  };


  // --- Auth Render ---

  if (authLoading) {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={48} />
        </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6 font-montserrat">
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-zinc-900 p-10 rounded-3xl border border-white/5 shadow-[0_0_100px_rgba(178,34,34,0.1)] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5">
              <Lock size={120} />
          </div>
          <div className="relative z-10 flex flex-col items-center mb-10">
            <div className="p-5 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl mb-6 border border-primary/20">
              <Shield className="text-primary w-8 h-8" />
            </div>
            <h1 className="text-3xl font-header text-white uppercase tracking-[0.2em] mb-2 text-center">
                {authView === 'forgot' ? 'Reset Access' : authView === 'reset' ? 'New Password' : 'Admin Portal'}
            </h1>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest text-center">
                {authView === 'forgot' ? 'Enter email to receive reset link' : authView === 'reset' ? 'Set your new secure password' : 'Taurus Signs Management Console'}
            </p>
          </div>

          <form onSubmit={authView === 'forgot' ? handleForgotPassword : handleAuthAction} className="space-y-6 relative z-10">
            {authView !== 'reset' && (
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Email Address</label>
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                        <input 
                        type="email" 
                        placeholder="admin@taurussigns.co.za"
                        className="w-full bg-black/50 border border-white/10 p-5 pl-12 rounded-2xl focus:border-primary text-white outline-none transition-all placeholder:text-zinc-800"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        required
                        />
                    </div>
                </div>
            )}
            
            {authView !== 'forgot' && (
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">
                        {authView === 'reset' ? 'New Password' : 'Password'}
                    </label>
                    <div className="relative">
                        <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                        <input 
                        type="password" 
                        placeholder="••••••••••••"
                        className="w-full bg-black/50 border border-white/10 p-5 pl-12 rounded-2xl focus:border-primary text-white outline-none transition-all placeholder:text-zinc-800"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        required
                        />
                    </div>
                </div>
            )}

            <button 
                type="submit"
                disabled={loading}
                className="bg-primary hover:bg-primary-dark w-full py-5 rounded-2xl text-white font-black uppercase tracking-[0.3em] text-xs transition-all active:scale-95 shadow-lg shadow-primary/20 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : (
                  authView === 'forgot' ? 'Send Reset Link' : 
                  authView === 'reset' ? 'Update Password' : 
                  'Access Dashboard'
              )}
            </button>

            <div className="text-center">
                {authView === 'login' ? (
                    <button type="button" onClick={() => setAuthView('forgot')} className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
                        Forgot Password?
                    </button>
                ) : (
                    <button type="button" onClick={() => setAuthView('login')} className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
                        Back to Login
                    </button>
                )}
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-montserrat flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/5 bg-zinc-900/50 backdrop-blur-xl flex flex-col p-4 md:p-6 md:fixed h-auto md:h-full z-40 transition-all">
          <div className="mb-12 flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 transition-transform group-hover:scale-105">
                  <Image 
                    src="/images/logo.png" 
                    alt="Taurus Signs Official Logo" 
                    fill 
                    className="object-contain"
                  />
                </div>
                <span className="hidden md:block font-header text-xl uppercase tracking-tighter">Taurus Signs</span>
              </div>
          </div>

          <nav className="flex flex-row md:flex-col gap-2 flex-grow overflow-x-auto md:overflow-x-visible no-scrollbar pb-2 md:pb-0">
              <button 
                onClick={() => setActiveMainTab('catalog')}
                className={`flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-3 md:p-4 rounded-xl transition-all border ${activeMainTab === 'catalog' ? 'bg-primary/20 text-primary border-primary/20 shadow-lg shadow-primary/10' : 'text-gray-500 hover:text-white hover:bg-white/5 border-transparent'}`}
              >
                  <LayoutGrid size={18} />
                  <span className="font-bold text-[10px] md:text-xs uppercase tracking-widest whitespace-nowrap">Catalog</span>
              </button>
              <button 
                onClick={() => setActiveMainTab('gallery')}
                className={`flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-3 md:p-4 rounded-xl transition-all border ${activeMainTab === 'gallery' ? 'bg-primary/20 text-primary border-primary/20 shadow-lg shadow-primary/10' : 'text-gray-500 hover:text-white hover:bg-white/5 border-transparent'}`}
              >
                  <ImageIcon size={18} />
                  <span className="font-bold text-[10px] md:text-xs uppercase tracking-widest whitespace-nowrap">Gallery</span>
              </button>
              <button 
                onClick={() => setActiveMainTab('settings')}
                className={`flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-3 md:p-4 rounded-xl transition-all border ${activeMainTab === 'settings' ? 'bg-primary/20 text-primary border-primary/20 shadow-lg shadow-primary/10' : 'text-gray-500 hover:text-white hover:bg-white/5 border-transparent'}`}
              >
                  <SettingsIcon size={18} />
                  <span className="font-bold text-[10px] md:text-xs uppercase tracking-widest whitespace-nowrap">Settings</span>
              </button>
              <button 
                onClick={() => setActiveMainTab('security')}
                className={`flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-3 md:p-4 rounded-xl transition-all border ${activeMainTab === 'security' ? 'bg-primary/20 text-primary border-primary/20 shadow-lg shadow-primary/10' : 'text-gray-500 hover:text-white hover:bg-white/5 border-transparent'}`}
              >
                  <Shield size={18} />
                  <span className="font-bold text-[10px] md:text-xs uppercase tracking-widest whitespace-nowrap">Security</span>
              </button>
          </nav>

          <div className="pt-4 md:pt-6 border-t border-white/5 mt-auto flex flex-row md:flex-col gap-2">
              <button 
                onClick={() => window.open('/', '_blank')}
                className="flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-3 md:p-4 rounded-xl text-zinc-500 hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest"
              >
                <Globe size={16} />
                <span className="md:block">Site</span>
              </button>
              <button 
                onClick={handleLogout}
                className="flex-1 md:flex-none flex items-center justify-center md:justify-start gap-3 p-3 md:p-4 rounded-xl text-primary/60 hover:text-primary transition-all text-[10px] font-bold uppercase tracking-widest"
              >
                <LogOut size={16} />
                <span className="md:block">Logout</span>
              </button>
          </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-6 md:p-12 min-h-screen">
        
        {/* --- Catalog Tab --- */}
        {activeMainTab === 'catalog' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-header uppercase tracking-tighter mb-2">Product Manager</h1>
                <p className="text-gray-500 text-sm font-medium">Configure categories, media and technical specifications</p>
              </div>
              <button 
                onClick={() => {
                    setEditingService({ id: `item-${Date.now()}` });
                    setActiveEditorTab('general');
                }}
                className="bg-primary hover:bg-primary/90 px-8 py-4 rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all active:scale-95"
              >
                <Plus size={18} /> Add New Entry
              </button>
            </header>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-40 gap-4 opacity-30">
                  <Loader2 className="animate-spin text-primary" size={32} />
                  <p className="text-[10px] font-bold uppercase tracking-[0.5em]">Syncing Catalog...</p>
              </div>
            ) : (
              <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                <AnimatePresence>
                {services.map((service, idx) => {
                  return (
                    <motion.div 
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-zinc-900/40 border border-white/5 rounded-3xl overflow-hidden group hover:border-primary/40 transition-all hover:bg-zinc-900/60 flex flex-col h-full shadow-2xl"
                    >
                      <div className="relative h-56">
                        <Image src={service.image_url} alt={service.title} fill className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                      </div>
                      <div className="p-8 flex-grow flex flex-col">
                        <h3 className="text-2xl font-header mb-3 uppercase tracking-tight">{service.title}</h3>
                        <p className="text-gray-500 text-xs font-medium mb-8 line-clamp-2 leading-relaxed flex-grow">{service.description}</p>
                        <div className="flex gap-3">
                          <button onClick={() => { setEditingService(service); setActiveEditorTab('general'); }} className="flex-1 bg-white/5 hover:bg-white/10 p-3 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all border border-white/5 active:scale-95">
                            <Edit2 size={12} /> Edit Detail
                          </button>
                          <button onClick={() => setServiceToDelete(service)} className="p-3 bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-500/10 rounded-xl transition-all active:scale-95">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        )}

        {/* --- Gallery Tab --- */}
        {activeMainTab === 'gallery' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-header uppercase tracking-tighter mb-2">Gallery Manager</h1>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">
                    Portfolios & Projects ({images.length}/40)
                </p>
              </div>
              <button 
                onClick={() => setShowGalleryUpload(true)}
                disabled={images.length >= 40}
                className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-4 rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all active:scale-95 text-white font-montserrat"
              >
                <Plus size={18} /> Add New Photo
              </button>
            </header>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-40 gap-4 opacity-30">
                  <Loader2 className="animate-spin text-primary" size={32} />
                  <p className="text-[10px] font-bold uppercase tracking-[0.5em]">Fetching Visuals...</p>
              </div>
            ) : (
              <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
                <AnimatePresence>
                {images.map((image, idx) => (
                    <motion.div 
                      key={image.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-zinc-900/40 border border-white/5 rounded-2xl overflow-hidden group hover:border-primary/40 transition-all h-fit shadow-2xl relative"
                    >
                      <div className="relative aspect-square">
                         <Image src={image.url} alt={image.title} fill className="object-cover opacity-80 group-hover:opacity-100 transition-all duration-700" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                         <button 
                             onClick={(e) => {
                                 e.stopPropagation();
                                 console.log('[UI DEBUG] Clicked trash for:', image.title);
                                 setImageToDelete(image);
                             }} 
                             className="absolute top-4 right-4 z-50 p-3 bg-red-600 hover:bg-red-500 text-white rounded-xl shadow-lg transition-all active:scale-90"
                             title="Delete photo"
                         >
                             <Trash2 size={18} />
                         </button>
                      </div>
                      <div className="p-4 bg-zinc-900">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-white truncate">{image.title}</h3>
                        <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest">{new Date(image.created_at).toLocaleDateString()}</p>
                      </div>
                    </motion.div>
                ))}
                </AnimatePresence>
                {!loading && images.length === 0 && (
                  <div className="col-span-full flex flex-col items-center justify-center py-32 border-2 border-dashed border-white/10 rounded-[3rem] opacity-20">
                      <ImageIcon size={48} className="mb-4" />
                      <p className="font-header text-xl uppercase tracking-widest">No Photos Uploaded Yet</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* --- Settings Tab --- */}
        {activeMainTab === 'settings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto pb-20">
            <header className="mb-12">
              <h1 className="text-4xl md:text-5xl font-header uppercase tracking-tighter mb-2">Company Settings</h1>
              <p className="text-gray-500 text-sm font-medium">Manage contact information, address details and recipients</p>
            </header>

            {!settings ? (
              <div className="flex flex-col items-center justify-center py-40 gap-4 opacity-30">
                <Loader2 className="animate-spin text-primary" size={32} />
                <p className="text-[10px] font-bold uppercase tracking-[0.5em]">Synchronizing Settings...</p>
              </div>
            ) : (
              <div className="space-y-10">
                <section className="bg-zinc-900/40 p-10 rounded-[2.5rem] border border-white/5 space-y-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-accent/20 text-accent rounded-xl flex items-center justify-center border border-accent/10">
                      <Mail size={18} />
                    </div>
                    <h2 className="text-2xl font-header uppercase tracking-tighter">Communication Channels</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Display Public Email</label>
                        <input className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-primary transition-all font-bold" value={settings.contact_email} onChange={e => setSettings({...settings, contact_email: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Quote Recipient Email</label>
                            <span className="text-[8px] font-bold text-accent uppercase bg-accent/10 px-2 py-0.5 rounded">Multiple Supported</span>
                        </div>
                        <input 
                            className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-primary transition-all font-bold" 
                            value={settings.quote_recipient_email} 
                            onChange={e => setSettings({...settings, quote_recipient_email: e.target.value})}
                            placeholder="email1@test.com, email2@test.com"
                        />
                        <p className="text-[8px] text-gray-600 font-bold uppercase tracking-widest mt-1 ml-1">Separate multiple emails with a comma.</p>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Landline Number</label>
                        <input className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-primary transition-all font-bold" value={settings.phone_landline} onChange={e => setSettings({...settings, phone_landline: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">WhatsApp Number</label>
                        <input className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-primary transition-all font-bold" value={settings.phone_whatsapp} onChange={e => setSettings({...settings, phone_whatsapp: e.target.value})} />
                    </div>
                  </div>
                </section>

                <section className="bg-zinc-900/40 p-10 rounded-[2.5rem] border border-white/5 space-y-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-accent/20 text-accent rounded-xl flex items-center justify-center border border-accent/10">
                      <MapPin size={18} />
                    </div>
                    <h2 className="text-2xl font-header uppercase tracking-tighter">Location Presence</h2>
                  </div>
                  <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Physical Address</label>
                      <input className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-primary transition-all font-bold" value={settings.address_physical} onChange={e => setSettings({...settings, address_physical: e.target.value})} />
                      <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-2 ml-1 italic">Note: Google Maps will automatically link to a generic search for this address.</p>
                  </div>
                </section>

                <section className="bg-zinc-900/40 p-10 rounded-[2.5rem] border border-white/5 space-y-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-accent/20 text-accent rounded-xl flex items-center justify-center border border-accent/10">
                      <MessageSquare size={18} />
                    </div>
                    <h2 className="text-2xl font-header uppercase tracking-tighter">Social Platforms</h2>
                    <div className="grid grid-cols-1 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Facebook URL</label>
                        <input className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-primary transition-all font-bold" value={settings.facebook_url} onChange={e => setSettings({...settings, facebook_url: e.target.value})} />
                    </div>
                  </div>
                 </div>
                </section>


                <div className="flex justify-end pt-10">
                  <button 
                    onClick={handleSaveSettings}
                    disabled={savingSettings}
                    className="bg-primary hover:bg-primary/90 px-16 py-6 rounded-3xl flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] shadow-xl shadow-primary/20 transition-all active:scale-95 disabled:opacity-50 text-white"
                  >
                    {savingSettings ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                    {savingSettings ? "Updating Cloud..." : "Persist Settings"}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* --- Security & Maintenance Tab --- */}
        {activeMainTab === 'security' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto pb-20">
            <header className="mb-12">
              <h1 className="text-4xl md:text-5xl font-header uppercase tracking-tighter mb-2">Security & Ops</h1>
              <p className="text-gray-500 text-sm font-medium">Protect your access and maintain system integrity</p>
            </header>

            <div className="flex gap-4 mb-8">
                {[{ id: 'password', label: 'Credentials', icon: Key }, { id: 'maintenance', label: 'Maintenance', icon: RefreshCcw }].map(tab => (
                    <button 
                        key={tab.id}
                        onClick={() => setActiveSecurityTab(tab.id as 'password' | 'maintenance')}
                        className={`px-8 py-4 rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-widest transition-all ${activeSecurityTab === tab.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-zinc-900 text-zinc-500 hover:text-white'}`}
                    >
                        <tab.icon size={16} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeSecurityTab === 'password' && (
                <div className="space-y-8">
                    <section className="bg-zinc-900/40 p-10 rounded-[2.5rem] border border-white/5 space-y-8">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-10 h-10 bg-primary/20 text-primary rounded-xl flex items-center justify-center border border-primary/10">
                            <Key size={18} />
                            </div>
                            <h2 className="text-2xl font-header uppercase tracking-tighter">Change Admin Password</h2>
                        </div>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-relaxed">
                            Updating this will change the password for your current Supabase Auth account.
                        </p>
                        
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">New Password</label>
                                <input 
                                    id="new-password-input"
                                    type="password" 
                                    className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-primary transition-all font-bold" 
                                    placeholder="Minimum 6 characters" 
                                />
                            </div>
                            <button 
                                onClick={() => {
                                    const input = document.getElementById('new-password-input') as HTMLInputElement;
                                    handleUpdatePassword(input.value);
                                    input.value = '';
                                }}
                                className="bg-primary hover:bg-primary/90 px-10 py-5 rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-widest transition-all active:scale-95"
                            >
                                <Save size={16} />
                                Update Credentials
                            </button>
                        </div>
                    </section>
                </div>
            )}

            {activeSecurityTab === 'maintenance' && (
                <div className="space-y-8">
                    <section className="bg-zinc-900/40 p-10 rounded-[2.5rem] border border-white/5 space-y-8">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-10 h-10 bg-accent/20 text-accent rounded-xl flex items-center justify-center border border-accent/10">
                            <RefreshCcw size={18} />
                            </div>
                            <h2 className="text-2xl font-header uppercase tracking-tighter">Factory Reset Console</h2>
                        </div>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-relaxed">
                            Use these to restore specific site sections if the content becomes corrupted or messy.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-8 bg-black/40 border border-white/5 rounded-3xl space-y-4">
                                <h3 className="font-header text-lg uppercase tracking-widest">Restore Services</h3>
                                <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                                    Replaces all current services with the original 11 categories (Industrial, Fleet, etc).
                                </p>
                                <button 
                                    onClick={handleResetServices}
                                    className="w-full py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all"
                                >
                                    Re-Populate Original Services
                                </button>
                            </div>

                        </div>
                    </section>
                </div>
            )}
          </motion.div>
        )}
      </main>

      {/* Modern Editor Slide-over (Catalog) */}
      <AnimatePresence>
      {editingService && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-md overflow-y-auto custom-scrollbar">
          <motion.div initial={{ y: 50, scale: 0.95 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: 0.95 }} className="w-full max-w-5xl bg-zinc-900 rounded-[2.5rem] border border-white/10 shadow-[0_0_100px_rgba(178,34,34,0.1)] relative overflow-hidden">
            <div className="flex justify-between items-center p-8 md:p-10 border-b border-white/5 bg-zinc-800/20">
              <div><h2 className="text-3xl font-header uppercase tracking-tighter">Product Configuration</h2></div>
              <button onClick={() => setEditingService(null)} className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl text-gray-400 hover:text-white transition-all"><X size={24} /></button>
            </div>
            <div className="flex flex-col md:flex-row min-h-[500px]">
                <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/5 p-6 space-y-2">
                    {[{ id: 'general', label: 'General Info', icon: FileText },{ id: 'media', label: 'Media & Assets', icon: ImageIcon }].map(tab => (
                        <button key={tab.id} onClick={() => setActiveEditorTab(tab.id as EditorTab)} className={`w-full flex items-center gap-4 p-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${activeEditorTab === tab.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
                            <tab.icon size={16} />{tab.label}
                        </button>
                    ))}
                </div>
                <div className="flex-1 p-8 md:p-12 overflow-y-auto max-h-[70vh] custom-scrollbar">
                    {activeEditorTab === 'general' && (
                        <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Product Title</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-black/40 border border-white/10 py-7 px-8 rounded-2xl text-xl outline-none focus:border-primary transition-all font-bold tracking-[0.05em] font-montserrat" 
                                    placeholder="e.g. ACM Billboard"
                                    value={editingService.title || ''} 
                                    onChange={e => setEditingService({...editingService, title: e.target.value})} 
                                />
                                {editingService.id && (
                                    <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest ml-1 mt-2">
                                        ID: {editingService.id} (Permanent Slug)
                                    </p>
                                )}
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Key Description</label>
                                <textarea 
                                    className="w-full bg-black/40 border border-white/10 p-6 rounded-3xl text-sm outline-none focus:border-primary transition-all h-40 leading-relaxed font-medium" 
                                    placeholder="Describe the service in detail..."
                                    value={editingService.description || ''} 
                                    onChange={e => setEditingService({...editingService, description: e.target.value})} 
                                />
                            </div>
                        </motion.div>
                    )}
                    {activeEditorTab === 'media' && (
                        <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-12">
                            <AssetUpload label="Main Showcase Image" value={editingService.image_url || ''} onUpload={(url) => setEditingService({...editingService, image_url: url})} folder="images" />
                        </motion.div>
                    )}
                </div>
            </div>
            <div className="p-8 md:p-10 border-t border-white/5 bg-zinc-800/10 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[10px] font-medium text-gray-600 uppercase tracking-[0.2em]">Live on click</p>
                <div className="flex gap-4 w-full md:w-auto">
                    <button disabled={savingService} onClick={() => setEditingService(null)} className="flex-1 md:flex-none px-10 py-4 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-white transition-all disabled:opacity-50">Discard</button>
                    <button disabled={savingService} onClick={handleSaveService} className="flex-1 md:flex-none bg-primary hover:bg-primary/90 px-16 py-4 rounded-2xl flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all active:scale-95 disabled:opacity-50 text-white font-montserrat">{savingService ? <Loader2 className="animate-spin" size={16} /> : <Save size={18} />}Publish</button>
                </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Upload Modal (Gallery) */}
      <AnimatePresence>
        {showGalleryUpload && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-zinc-900 w-full max-w-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-white/5 flex justify-between items-center bg-zinc-800/20"><h2 className="text-2xl font-header uppercase tracking-tighter">Add to Portfolio</h2><button onClick={() => setShowGalleryUpload(false)} className="text-gray-500 hover:text-white transition-all"><X size={24} /></button></div>
                <div className="p-10 space-y-8">
                    <div className="space-y-2"><label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Photo Title</label><input type="text" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-primary transition-all font-bold font-montserrat" placeholder="e.g. Retail Shopfront" value={newImage.title} onChange={e => setNewImage({...newImage, title: e.target.value})} /></div>
                    <div className="space-y-2"><AssetUpload label="Portfolio Image" value={newImage.url} onUpload={(url) => { const parts = url.split('/public/assets/'); const path = parts.length > 1 ? parts[1] : ''; setNewImage({...newImage, url, storage_path: path, category: 'Portfolio' }); }} folder="images" /></div>
                    <button onClick={handleUploadGallery} disabled={uploadingImage || !newImage.url || !newImage.title} className="w-full bg-primary hover:bg-primary/90 py-5 rounded-2xl flex items-center justify-center gap-4 text-xs font-black uppercase tracking-[0.3em] shadow-xl shadow-primary/20 transition-all active:scale-95 disabled:opacity-30 text-white font-montserrat">{uploadingImage ? <><Loader2 className="animate-spin" size={20} />Syncing...</> : <><Upload size={20} />Publish</>}</button>
                </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Delete Confirmation Modal (Gallery) */}
      <AnimatePresence>
        {imageToDelete && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-zinc-900 w-full max-w-sm rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl p-10 text-center space-y-8">
                <div className="mx-auto w-20 h-20 bg-red-600/10 text-red-500 rounded-3xl flex items-center justify-center border border-red-500/20">
                    <Trash2 size={32} />
                </div>
                <div className="space-y-3">
                    <h3 className="text-2xl font-header uppercase tracking-tighter">Are you sure?</h3>
                    <p className="text-gray-400 text-sm font-medium leading-relaxed">
                        Deleting &quot;<span className="text-white font-bold">{imageToDelete.title}</span>&quot; is permanent. You cannot undo this action.
                    </p>
                </div>
                <div className="flex flex-col gap-3">
                    <button 
                        onClick={handleDeleteGallery} 
                        disabled={deletingImage}
                        className="w-full bg-red-600 hover:bg-red-500 py-5 rounded-2xl flex items-center justify-center gap-3 text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-red-600/20 transition-all active:scale-95 disabled:opacity-50 text-white font-montserrat"
                    >
                        {deletingImage ? <Loader2 className="animate-spin" size={18} /> : <Trash2 size={18} />}
                        {deletingImage ? "Deleting..." : "Confirm Delete"}
                    </button>
                    <button 
                        onClick={() => setImageToDelete(null)} 
                        disabled={deletingImage}
                        className="w-full bg-white/5 hover:bg-white/10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 text-gray-500 hover:text-white"
                    >
                        Cancel
                    </button>
                </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Delete Confirmation Modal (Gallerry/Services) */}
      <AnimatePresence>
        {serviceToDelete && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-zinc-900 w-full max-w-sm rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl p-10 text-center space-y-8">
                <div className="mx-auto w-20 h-20 bg-red-600/10 text-red-500 rounded-3xl flex items-center justify-center border border-red-500/20">
                    <Trash2 size={32} />
                </div>
                <div className="space-y-3">
                    <h3 className="text-2xl font-header uppercase tracking-tighter">Remove Product?</h3>
                    <p className="text-gray-400 text-sm font-medium leading-relaxed">
                        Deleting &quot;<span className="text-white font-bold">{serviceToDelete.title}</span>&quot; will remove it from the catalog.
                    </p>
                </div>
                <div className="flex flex-col gap-3">
                    <button 
                        onClick={handleDeleteService} 
                        disabled={deletingService}
                        className="w-full bg-red-600 hover:bg-red-500 py-5 rounded-2xl flex items-center justify-center gap-3 text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-red-600/20 transition-all active:scale-95 disabled:opacity-50 text-white font-montserrat"
                    >
                        {deletingService ? <Loader2 className="animate-spin" size={18} /> : <Trash2 size={18} />}
                        {deletingService ? "Syncing..." : "Delete From Catalog"}
                    </button>
                    <button 
                        onClick={() => setServiceToDelete(null)} 
                        disabled={deletingService}
                        className="w-full bg-white/5 hover:bg-white/10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all active:scale-95 text-gray-500 hover:text-white"
                    >
                        Keep Product
                    </button>
                </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
