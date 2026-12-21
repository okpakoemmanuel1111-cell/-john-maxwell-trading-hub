import React, { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from './supabase';
import { translations } from './translations';
import { ShieldCheck, TrendingUp, Globe2, ArrowUpRight, LockKeyhole, Menu, X, LayoutDashboard, CircleHelp, LogOut, UserRound, Activity } from 'lucide-react';

const languages = [{code:'en',label:'English'},{code:'pt',label:'Português'},{code:'fr',label:'Français'},{code:'es',label:'Español'},{code:'it',label:'Italiano'}];

export default function App() {
  const [lang,setLang] = useState('en');
  const [page,setPage] = useState('home');
  const [selectedMarket, setSelectedMarket] = useState('FX:EURUSD');
  const [session,setSession] = useState(null);
  const [profile,setProfile] = useState(null);
  const [publicWithdrawals, setPublicWithdrawals] = useState([]);
const [publicDeposits, setPublicDeposits] = useState([]);
  const [adminSupportMessages, setAdminSupportMessages] = useState([]);
const [adminSupportLoading, setAdminSupportLoading] = useState(false);
const [adminReply, setAdminReply] = useState({});
const [adminSupportNotice, setAdminSupportNotice] = useState('');
  const [videos, setVideos] = useState([]);
const [videoTitle, setVideoTitle] = useState('');
const [videoDescription, setVideoDescription] = useState('');
  const [videoThumbnailUrl, setVideoThumbnailUrl] = useState('');
const [videoType, setVideoType] = useState('upload');
const [videoFile, setVideoFile] = useState(null);
const [youtubeUrl, setYoutubeUrl] = useState('');
const [videoLoading, setVideoLoading] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState(null);
const [videoNotice, setVideoNotice] = useState('');
  useEffect(() => {
  if (!isSupabaseConfigured) return;

  async function loadPublicTransactions() {
    const [withdrawalsResult, depositsResult] = await Promise.all([
      supabase
        .from('public_profit_withdrawals')
        .select('*')
        .order('reviewed_at', { ascending: false })
        .limit(10),

      supabase
        .from('public_client_deposits')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10)
    ]);

    if (withdrawalsResult.error) {
      console.error('Public withdrawals:', withdrawalsResult.error);
    } else {
      setPublicWithdrawals(withdrawalsResult.data || []);
    }

    if (depositsResult.error) {
      console.error('Public deposits:', depositsResult.error);
    } else {
      setPublicDeposits(depositsResult.data || []);
    }
  }

  loadPublicTransactions();
}, []);
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [tradePair, setTradePair] = useState('EUR/USD');
const [tradeDirection, setTradeDirection] = useState('BUY');
const [tradeLotSize, setTradeLotSize] = useState('');
const [tradeEntryPrice, setTradeEntryPrice] = useState('');
const [tradeProfitLoss, setTradeProfitLoss] = useState('0');
const [tradeNotice, setTradeNotice] = useState('');
const [tradeSaving, setTradeSaving] = useState(false);
const [adminTradingPositions, setAdminTradingPositions] = useState([]);
const [adminTradingLoading, setAdminTradingLoading] = useState(false);
  const [editingTradeId, setEditingTradeId] = useState(null);
const [editingProfitLoss, setEditingProfitLoss] = useState('');
const [updatingTrade, setUpdatingTrade] = useState(false);
  const [adminClientBalances, setAdminClientBalances] = useState([]);
const [adminBalancesLoading, setAdminBalancesLoading] = useState(false);
const [adminBalancesError, setAdminBalancesError] = useState('');
  const [creditAmount, setCreditAmount] = useState('');
const [creditCurrency, setCreditCurrency] = useState('USD');
const [creditReason, setCreditReason] = useState('');
const [creditNotice, setCreditNotice] = useState('');
  const [depositAmount, setDepositAmount] = useState('');
const [depositCurrency, setDepositCurrency] = useState('USD');
const [depositMethod, setDepositMethod] = useState('bank_transfer');
const [depositReference, setDepositReference] = useState('');
const [depositNotice, setDepositNotice] = useState('');
const [deposits, setDeposits] = useState([]);
  const [balances, setBalances] = useState([]);
  const [tradingPositions, setTradingPositions] = useState([]);
  const [allTradingPositions, setAllTradingPositions] = useState([]);
const [tradingPositionsLoading, setTradingPositionsLoading] = useState(false);
const [tradingPositionsError, setTradingPositionsError] = useState('');
const [balancesLoading, setBalancesLoading] = useState(false);
  const [balanceError, setBalanceError] = useState('');
const [depositsLoading, setDepositsLoading] = useState(false);
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
const [withdrawalCurrency, setWithdrawalCurrency] = useState('USD');
const [withdrawalMethod, setWithdrawalMethod] = useState('bank_transfer');
const [withdrawalDetails, setWithdrawalDetails] = useState('');
const [withdrawalNotice, setWithdrawalNotice] = useState('');
const [withdrawals, setWithdrawals] = useState([]);
const [withdrawalsLoading, setWithdrawalsLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);
const [transactionsLoading, setTransactionsLoading] = useState(false);
  
const [supportSubject, setSupportSubject] = useState('');
const [supportMessage, setSupportMessage] = useState('');
const [supportNotice, setSupportNotice] = useState('');
const [supportLoading, setSupportLoading] = useState(false);
const [supportMessages, setSupportMessages] = useState([]);

  
const [clientsLoading, setClientsLoading] = useState(false);
const [clientsError, setClientsError] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState('');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [form,setForm] = useState({fullName:'',email:'',password:'',confirm:''});
  
async function submitSupportMessage() {
  if (!session?.user) {
    setSupportNotice('Please log in to contact support.');
    return;
  }

  if (!supportSubject.trim() || !supportMessage.trim()) {
    setSupportNotice('Please enter a subject and message.');
    return;
  }

  setSupportLoading(true);
  setSupportNotice('');

  const { error } = await supabase
    .from('support_messages')
    .insert({
      user_id: session.user.id,
      subject: supportSubject.trim(),
      message: supportMessage.trim()
    });

  if (error) {
    setSupportNotice('Message failed: ' + error.message);
  } else {
    setSupportNotice('Your message has been sent successfully.');
    setSupportSubject('');
    setSupportMessage('');
  }

  setSupportLoading(false);
}

async function loadVideos() {
  const { data, error } = await supabase
    .from('videos')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    setVideoNotice('Could not load videos: ' + error.message);
    return;
  }

  const preparedVideos = await Promise.all(
    (data || []).map(async video => {
      if (video.video_type === 'upload' && video.storage_path) {
        const { data: signed, error: signedError } =
          await supabase.storage
            .from('trading-videos')
            .createSignedUrl(video.storage_path, 3600);

        return {
          ...video,
          playback_url: signedError ? null : signed?.signedUrl
        };
      }

      return { ...video, playback_url: video.video_url };
    })
  );

  setVideos(preparedVideos);
}

async function saveVideo() {
  if (!videoTitle.trim()) {
    setVideoNotice('Please enter a video title.');
    return;
  }

  if (videoType === 'upload' && !videoFile) {
    setVideoNotice('Please select an MP4 video.');
    return;
  }

  if (videoType === 'youtube' && !youtubeUrl.trim()) {
    setVideoNotice('Please enter a YouTube link.');
    return;
  }

  if (videoType === 'upload') {
    if (videoFile.size > 50 * 1024 * 1024) {
      setVideoNotice('Video must not exceed 50 MB.');
      return;
    }

    if (videoFile.type !== 'video/mp4') {
      setVideoNotice('Only MP4 videos are allowed.');
      return;
    }
  }

  setVideoLoading(true);
  setVideoNotice('');

  let storagePath = null;

  if (videoType === 'upload') {
    storagePath = `${Date.now()}-${videoFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

    const { error: uploadError } = await supabase.storage
      .from('trading-videos')
      .upload(storagePath, videoFile, {
        contentType: 'video/mp4',
        upsert: false
      });

    if (uploadError) {
      setVideoNotice('Upload failed: ' + uploadError.message);
      setVideoLoading(false);
      return;
    }
  }

  const { error } = await supabase.from('videos').insert({
    title: videoTitle.trim(),
    description: videoDescription.trim(),
    video_type: videoType,
    video_url: videoType === 'youtube' ? youtubeUrl.trim() : null,
    storage_path: storagePath,
    thumbnail_url: videoThumbnailUrl.trim() || (
  videoType === 'youtube'
    ? `https://img.youtube.com/vi/${youtubeUrl.split('v=')[1]?.split('&')[0] || youtubeUrl.split('/').pop().split('?')[0]}/hqdefault.jpg`
    : null
),
    is_published: false
  });

  if (error) {
    if (storagePath) {
      await supabase.storage.from('trading-videos').remove([storagePath]);
    }

    setVideoNotice('Could not save video: ' + error.message);
  } else {
    setVideoNotice('Video saved as unpublished.');
    setVideoTitle('');
    setVideoDescription('');
    setVideoFile(null);
    setYoutubeUrl('');
    await loadVideos();
  }

  setVideoLoading(false);
}

async function toggleVideoPublish(video) {
  const { error } = await supabase
    .from('videos')
    .update({ is_published: !video.is_published })
    .eq('id', video.id);

  if (error) {
    setVideoNotice('Update failed: ' + error.message);
  } else {
    setVideoNotice('Video publication status updated.');
    await loadVideos();
  }
}

async function deleteVideo(video) {
  const { error } = await supabase
    .from('videos')
    .delete()
    .eq('id', video.id);

  if (error) {
    setVideoNotice('Delete failed: ' + error.message);
    return;
  }

  if (video.storage_path) {
    await supabase.storage
      .from('trading-videos')
      .remove([video.storage_path]);
  }

  setVideoNotice('Video deleted.');
  await loadVideos();
}

  
async function loadClientSupportMessages() {
  if (!session?.user || !supabase) return;

  const { data, error } = await supabase
    .from('support_messages')
    .select('id, subject, message, reply, status, created_at, replied_at')
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    setSupportNotice('Could not load your messages: ' + error.message);
    return;
  }

  setSupportMessages(data || []);
}
  
  useEffect(() => {
  if (profile?.role === 'admin') {
    loadAdminSupportMessages();
  }

  if (profile?.role === 'client' && page === 'dashboard') {
    loadClientSupportMessages();
  }
}, [profile, page, session]);
  const t = translations[lang];

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({data}) => setSession(data.session));
    const { data:{subscription} } = supabase.auth.onAuthStateChange((_event,next) => setSession(next));
    return () => subscription.unsubscribe();
  },[]);
  useEffect(() => {
  if (!supabase) return;
  loadVideos();
}, [page, profile?.role]); 
async function loadAdminSupportMessages() {
  if (profile?.role !== 'admin' || !supabase) return;

  setAdminSupportLoading(true);
  setAdminSupportNotice('');

  const { data, error } = await supabase
    .from('support_messages')
    .select('id, user_id, subject, message, reply, status, created_at, replied_at')
    .order('created_at', { ascending: false });

  if (error) {
    setAdminSupportNotice('Could not load messages: ' + error.message);
  } else {
    const userIds = [...new Set((data || []).map(item => item.user_id))];

    let profileRows = [];

    if (userIds.length) {
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, full_name')
        .in('id', userIds);

      if (!profilesError) {
        profileRows = profilesData || [];
      }
    }

    const names = {};
    profileRows.forEach(item => {
      names[item.id] = item.full_name;
    });

    setAdminSupportMessages(
      (data || []).map(item => ({
        ...item,
        client_name: names[item.user_id] || 'Client'
      }))
    );
  }

  setAdminSupportLoading(false);
}
  async function sendAdminSupportReply(messageId) {
  if (profile?.role !== 'admin') return;

  const reply = (adminReply[messageId] || '').trim();

  if (!reply) {
    setAdminSupportNotice('Please enter a reply first.');
    return;
  }

  const { error } = await supabase
    .from('support_messages')
    .update({
      reply: reply,
      status: 'answered',
      replied_at: new Date().toISOString()
    })
    .eq('id', messageId);

  if (error) {
    setAdminSupportNotice('Reply failed: ' + error.message);
    return;
  }

  setAdminReply(prev => ({
    ...prev,
    [messageId]: ''
  }));

  setAdminSupportNotice('Your reply has been sent successfully.');
  await loadAdminSupportMessages();
  }
  useEffect(() => {
  async function loadProfile() {
    if (!session?.user || !supabase) {
      setProfile(null);
      setProfileLoading(false);
      return;
    }

    setProfileLoading(true);

    const { data, error } = await supabase
      .from('profiles')
      .select('full_name, role')
      .eq('id', session.user.id)
      .maybeSingle();

    if (error) {
  console.error('Profile error:', error.message);
  setNotice('Profile error: ' + error.message);
  setProfile(null);
} else {
  console.log('Loaded profile:', data);
  setProfile(data);
  setNotice('Loaded role: ' + (data?.role || 'No role found'));
    }

    setProfileLoading(false);
  }

  if (isSupabaseConfigured) {
    loadProfile();
  }
}, [session]);
  useEffect(() => {
  async function loadClients() {
    if (page !== 'admin' || !session?.user || profile?.role !== 'admin') {
      return;
    }

    setClientsLoading(true);
    setClientsError('');

    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, role, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      setClientsError(error.message);
    } else {
      setClients(data || []);
    }

    setClientsLoading(false);
  }

  loadClients();
}, [page, session, profile]);
  useEffect(() => {
  async function loadDeposits() {
    if (page !== 'admin' || profile?.role !== 'admin') return;

    setDepositsLoading(true);

    const { data, error } = await supabase
      .from('deposit_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading deposits:', error.message);
    } else {
      setDeposits(data || []);
    }

    setDepositsLoading(false);
  }

  loadDeposits();
}, [page, profile]);
  useEffect(() => {
  async function loadClientDeposits() {
    if (page !== 'dashboard' || !session?.user || profile?.role !== 'client') {
      return;
    }

    setDepositsLoading(true);

    const { data, error } = await supabase
      .from('deposit_requests')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading client deposits:', error.message);
      setDeposits([]);
    } else {
      setDeposits(data || []);
    }

    setDepositsLoading(false);
  }

  loadClientDeposits();
}, [page, session, profile]);
  useEffect(() => {
  async function loadClientWithdrawals() {
    if (
      page !== 'dashboard' ||
      !session?.user ||
      profile?.role === 'admin'
    ) return;

    setWithdrawalsLoading(true);

    const { data, error } = await supabase
      .from('withdrawal_requests')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Withdrawal history error:', error.message);
    } else {
      setWithdrawals(data || []);
    }

    setWithdrawalsLoading(false);
  }

  loadClientWithdrawals();
}, [page, session, profile]);
  useEffect(() => {
  async function loadClientTransactions() {
    if (
      page !== 'dashboard' ||
      !session?.user ||
      profile?.role !== 'client'
    ) {
      return;
    }

    setTransactionsLoading(true);

    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Transaction history error:', error.message);
      setTransactions([]);
    } else {
      setTransactions(data || []);
    }

    setTransactionsLoading(false);
  }

  loadClientTransactions();
}, [page, session, profile]);
  useEffect(() => {
    async function loadClientTradingPositions() {
  if (
    page !== 'dashboard' ||
    !session?.user ||
    profile?.role === 'admin'
  ) return;

  setTradingPositionsLoading(true);
  setTradingPositionsError('');

  const { data, error } = await supabase
    .from('trading_positions')
    .select('*')
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    setTradingPositions([]);
    setAllTradingPositions([]);
    setTradingPositionsError(error.message);
  } else {
    setAllTradingPositions(data || []);
    setTradingPositions(
      (data || []).filter(trade => trade.status === 'open')
    );
  }

  setTradingPositionsLoading(false);
}
  async function loadClientBalances() {
    if (
      page !== 'dashboard' ||
      !session?.user ||
      profile?.role === 'admin'
    ) return;

    setBalancesLoading(true);

    const { data, error } = await supabase
      .from('balances')
      .select('*')
      .eq('user_id', session.user.id);

    if (error) {
  setBalances([]);
  setBalanceError(error.message);
} else {
  setBalances(data || []);
  setBalanceError('');
    }

    setBalancesLoading(false);
  }

  loadClientBalances();
    loadClientTradingPositions();
}, [page, session, profile]);
  useEffect(() => {
  loadAdminClientBalances();
  loadAdminTradingPositions();
}, [selectedClient, profile]);
  useEffect(() => {
  async function loadAdminWithdrawals() {
    if (page !== 'admin' || profile?.role !== 'admin') return;

    setWithdrawalsLoading(true);

    const { data, error } = await supabase
      .from('withdrawal_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Admin withdrawal loading error:', error.message);
    } else {
      setWithdrawals(data || []);
    }

    setWithdrawalsLoading(false);
  }

  loadAdminWithdrawals();
}, [page, profile]);
  async function submitWithdrawal(e) {
  e.preventDefault();
  setWithdrawalNotice('');

  if (!session?.user) {
    setWithdrawalNotice('Please sign in first.');
    return;
  }

  const amount = Number(withdrawalAmount);

  if (!Number.isFinite(amount) || amount <= 0) {
    setWithdrawalNotice('Enter a valid withdrawal amount.');
    return;
  }

  if (!withdrawalDetails.trim()) {
    setWithdrawalNotice('Enter your bank or wallet details.');
    return;
  }

  const { error } = await supabase
    .from('withdrawal_requests')
    .insert({
      user_id: session.user.id,
      amount,
      currency: withdrawalCurrency,
      payment_method: withdrawalMethod,
      payment_details: withdrawalDetails.trim()
    });

  if (error) {
    setWithdrawalNotice(error.message);
    return;
  }

  setWithdrawalNotice('Withdrawal request submitted successfully.');
  setWithdrawalAmount('');
  setWithdrawalDetails('');
  }
  async function submitDeposit(e) {
  e.preventDefault();
  setDepositNotice('');

  if (!session?.user) {
    setDepositNotice('Please sign in first.');
    return;
  }

  const amount = Number(depositAmount);

  if (!Number.isFinite(amount) || amount <= 0) {
    setDepositNotice('Enter a valid deposit amount.');
    return;
  }

  const { error } = await supabase
    .from('deposit_requests')
    .insert({
      user_id: session.user.id,
      amount,
      currency: depositCurrency,
      payment_method: depositMethod,
      payment_reference: depositReference || null
    });

  if (error) {
    setDepositNotice(error.message);
    return;
  }

  setDepositNotice('Deposit request submitted successfully.');
  setDepositAmount('');
  setDepositReference('');
  }

  
async function updateDepositStatus(depositId, status) {
  if (!session?.user) {
    setDepositNotice('You must be logged in.');
    return;
  }

  if (profile?.role !== 'admin') {
    setDepositNotice('Administrator access required.');
    return;
  }

  setDepositNotice('Processing deposit...');

  let updatedDeposit;

  if (status === 'approved') {
    const { error } = await supabase.rpc(
      'approve_deposit_request',
      { p_deposit_id: depositId }
    );

    if (error) {
      setDepositNotice(error.message);
      return;
    }

    const { data, error: fetchError } = await supabase
      .from('deposit_requests')
      .select('*')
      .eq('id', depositId)
      .single();

    if (fetchError) {
      setDepositNotice(fetchError.message);
      return;
    }

    updatedDeposit = data;

  } else {
    const { data, error } = await supabase
      .from('deposit_requests')
      .update({
        status: 'rejected',
        reviewed_by: session.user.id,
        reviewed_at: new Date().toISOString()
      })
      .eq('id', depositId)
      .eq('status', 'pending')
      .select()
      .single();

    if (error) {
      setDepositNotice(error.message);
      return;
    }

    updatedDeposit = data;
  }

  setDeposits(current =>
    current.map(deposit =>
      deposit.id === depositId ? updatedDeposit : deposit
    )
  );

  const emailResult = await supabase.functions.invoke(
    'send-email',
    {
      body: {
        user_id: updatedDeposit.user_id,
        subject: status === 'approved'
          ? 'Your deposit has been approved'
          : 'Your deposit has been rejected',
        html: status === 'approved'
          ? '<h2>Deposit Approved</h2><p>Your deposit has been approved and your account balance has been credited.</p><p>Thank you for choosing John Maxwell Trading Hub.</p>'
          : '<h2>Deposit Rejected</h2><p>Unfortunately, your deposit request has been rejected. Please contact our support team for assistance.</p>'
      }
    }
  );

  if (emailResult.error || emailResult.data?.error) {
    setDepositNotice(
      'Deposit ' + status + ' successfully, but email notification failed.'
    );
    return;
  }

  setDepositNotice(
    'Deposit ' + status + ' successfully. Client email notification sent.'
  );
    }
  


async function creditClientBalance() {
  if (profile?.role !== 'admin') {
    setCreditNotice('Administrator access required.');
    return;
  }

  if (!selectedClient) {
    setCreditNotice('Please select a client.');
    return;
  }

  if (!creditAmount || Number(creditAmount) <= 0) {
    setCreditNotice('Enter a valid amount.');
    return;
  }

  if (!creditReason.trim()) {
    setCreditNotice('Please enter a reason.');
    return;
  }

  setCreditNotice('Processing credit...');

  const amount = Number(creditAmount);
  const currency = creditCurrency;
  const reason = creditReason.trim();

  const { error } = await supabase.rpc('admin_credit_balance', {
    p_user_id: selectedClient.id,
    p_amount: amount,
    p_currency: currency,
    p_reason: reason
  });

  if (error) {
    setCreditNotice('Credit failed: ' + error.message);
    return;
  }

  const escapeHtml = value =>
    String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);

  const emailResult = await supabase.functions.invoke('send-email', {
    body: {
      user_id: selectedClient.id,
      subject: 'Your account balance has been credited',
      html: `
        <h2>Account Balance Credited</h2>
        <p>Your account has received a new credit.</p>
        <p><strong>Amount:</strong> ${amount.toFixed(2)} ${escapeHtml(currency)}</p>
        <p><strong>Reason:</strong> ${escapeHtml(reason)}</p>
        <p>Thank you for choosing John Maxwell Trading Hub.</p>
      `
    }
  });

  setCreditAmount('');
  setCreditReason('');

  if (emailResult.error || emailResult.data?.error) {
    setCreditNotice(
      'Balance credited successfully, but email notification failed.'
    );
    return;
  }

  setCreditNotice(
    'Client balance credited successfully. Email notification sent.'
  );
          }
  
  
async function testEmailNotification() {
  setCreditNotice('Sending test email...');

  const { data, error } = await supabase.functions.invoke(
    'send-email',
    {
      body: {
        to: 'okpakoemmanuel1111@gmail.com',
        subject: 'John Maxwell Trading Hub - Email Test',
        html: '<h2>Email test successful</h2><p>Your email notification system is working.</p>'
      }
    }
  );

  if (error) {
    setCreditNotice('Email failed: ' + error.message);
    return;
  }

  setCreditNotice('Email request sent. Check your inbox.');
}
  
  async function loadAdminClientBalances() {
  if (profile?.role !== 'admin' || !selectedClient) {
    setAdminClientBalances([]);
    return;
  }

  setAdminBalancesLoading(true);
  setAdminBalancesError('');

  const { data, error } = await supabase
    .from('balances')
    .select('*')
    .eq('user_id', selectedClient.id);

  if (error) {
    setAdminClientBalances([]);
    setAdminBalancesError(error.message);
  } else {
    setAdminClientBalances(data || []);
  }

  setAdminBalancesLoading(false);
  }
async function saveTradingPosition() {
  if (profile?.role !== 'admin' || !selectedClient) {
    setTradeNotice('Please select a client first.');
    return;
  }

  if (
    !tradeLotSize ||
    !tradeEntryPrice ||
    Number(tradeLotSize) <= 0 ||
    Number(tradeEntryPrice) <= 0
  ) {
    setTradeNotice('Enter a valid lot size and entry price.');
    return;
  }

  setTradeSaving(true);
  setTradeNotice('');

  const { error } = await supabase
    .from('trading_positions')
    .insert({
      user_id: selectedClient.id,
      pair: tradePair,
      direction: tradeDirection,
      lot_size: Number(tradeLotSize),
      entry_price: Number(tradeEntryPrice),
      profit_loss: Number(tradeProfitLoss) || 0,
      status: 'open'
    });

  if (error) {
    setTradeNotice(error.message);
  } else {
    setTradeNotice('Trading position added successfully.');
    setTradeLotSize('');
    setTradeEntryPrice('');
    setTradeProfitLoss('0');
  }

  setTradeSaving(false);
}
  async function loadAdminTradingPositions() {
  if (profile?.role !== 'admin' || !selectedClient) {
    setAdminTradingPositions([]);
    return;
  }

  setAdminTradingLoading(true);

  const { data, error } = await supabase
    .from('trading_positions')
    .select('*')
    .eq('user_id', selectedClient.id)
    .order('created_at', { ascending: false });

  if (error) {
    setAdminTradingPositions([]);
    setTradeNotice(error.message);
  } else {
    setAdminTradingPositions(data || []);
  }

  setAdminTradingLoading(false);
}
  async function updateTradingPosition(tradeId) {
  setUpdatingTrade(true);
  setTradeNotice('');

  const { error } = await supabase
    .from('trading_positions')
    .update({
      profit_loss: Number(editingProfitLoss),
      updated_at: new Date().toISOString()
    })
    .eq('id', tradeId);

  if (error) {
    setTradeNotice(error.message);
  } else {
    setTradeNotice('Trading profit/loss updated successfully. Position remains open.');
    setEditingTradeId(null);
    setEditingProfitLoss('');
    await loadAdminTradingPositions();
  }

  setUpdatingTrade(false);
  }
  async function closeTradingPosition(tradeId) {
  setUpdatingTrade(true);
  setTradeNotice('');

  const { error } = await supabase
    .from('trading_positions')
    .update({
      profit_loss: Number(editingProfitLoss),
      status: 'closed',
      updated_at: new Date().toISOString()
    })
    .eq('id', tradeId);

  if (error) {
    setTradeNotice(error.message);
  } else {
    setTradeNotice('Position closed successfully.');
    setEditingTradeId(null);
    setEditingProfitLoss('');
    await loadAdminTradingPositions();
  }

  setUpdatingTrade(false);
  }
async function updateWithdrawalStatus(withdrawalId, status) {
  if (!session?.user || profile?.role !== 'admin') {
    setWithdrawalNotice('Administrator access required.');
    return;
  }

  let updatedWithdrawal;

  if (status === 'approved') {
    const { error } = await supabase.rpc(
      'approve_withdrawal_request',
      { p_withdrawal_id: withdrawalId }
    );

    if (error) {
      setWithdrawalNotice('Approval failed: ' + error.message);
      return;
    }

    const { data, error: fetchError } = await supabase
      .from('withdrawal_requests')
      .select('*')
      .eq('id', withdrawalId)
      .single();

    if (fetchError) {
      setWithdrawalNotice(fetchError.message);
      return;
    }

    updatedWithdrawal = data;

  } else if (status === 'rejected') {
    const { data, error } = await supabase
      .from('withdrawal_requests')
      .update({
        status: 'rejected',
        reviewed_by: session.user.id,
        reviewed_at: new Date().toISOString()
      })
      .eq('id', withdrawalId)
      .eq('status', 'pending')
      .select()
      .single();

    if (error) {
      setWithdrawalNotice('Rejection failed: ' + error.message);
      return;
    }

    updatedWithdrawal = data;

  } else {
    setWithdrawalNotice('Invalid withdrawal status.');
    return;
  }

  setWithdrawals(current =>
    current.map(withdrawal =>
      withdrawal.id === withdrawalId ? updatedWithdrawal : withdrawal
    )
  );

  const emailResult = await supabase.functions.invoke(
    'send-email',
    {
      body: {
        user_id: updatedWithdrawal.user_id,
        subject: status === 'approved'
          ? 'Your withdrawal has been approved'
          : 'Your withdrawal has been rejected',
        html: status === 'approved'
          ? '<h2>Withdrawal Approved</h2><p>Your withdrawal request has been approved and processed.</p><p>Thank you for choosing John Maxwell Trading Hub.</p>'
          : '<h2>Withdrawal Rejected</h2><p>Unfortunately, your withdrawal request has been rejected. Please contact our support team for assistance.</p>'
      }
    }
  );

  if (emailResult.error || emailResult.data?.error) {
    setWithdrawalNotice(
      'Withdrawal ' + status + ' successfully, but email notification failed.'
    );
    return;
  }

  setWithdrawalNotice(
    'Withdrawal ' + status + ' successfully. Client email notification sent.'
  );
}
  
  

  const update = e => setForm({...form,[e.target.name]:e.target.value});
  async function submit(e) {
    e.preventDefault(); setNotice('');
    if (!isSupabaseConfigured) { setNotice(t.noConfig); return; }
    if (page === 'signup' && form.password !== form.confirm) { setNotice('Passwords do not match.'); return; }
    setBusy(true);
    try {
      if (page === 'signup') {
        const {error} = await supabase.auth.signUp({email:form.email,password:form.password,options:{data:{full_name:form.fullName}}});
        if (error) throw error;
        setNotice(t.verify); setPage('login');
      } else {
        const {error} = await supabase.auth.signInWithPassword({email:form.email,password:form.password});
        if (error) throw error;
        setPage('dashboard');
      }
    } catch(err) { setNotice(err.message || 'Something went wrong.'); }
    finally { setBusy(false); }
  }
  async function logout() { await supabase.auth.signOut(); setPage('home'); setNotice(''); }
  const go = p => { setPage(p); setMobileOpen(false); setNotice(''); };
  const signedIn = Boolean(session);
const totalTradingProfit = allTradingPositions.reduce(
  (sum, trade) => sum + Number(trade.profit_loss || 0),
  0
);

const actualOpenTrades = allTradingPositions.filter(
  trade => trade.status === 'open'
).length;

const closedTrades = allTradingPositions.filter(
  trade => trade.status === 'closed'
);

const winningTrades = closedTrades.filter(
  trade => Number(trade.profit_loss) > 0
).length;

const actualWinRate = closedTrades.length > 0
  ? Math.round((winningTrades / closedTrades.length) * 100)
  : 0;
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={()=>go('home')}><span className="brand-mark">JM</span><span>JOHN MAXWELL<small>TRADING HUB</small></span></a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
      <nav className={mobileOpen?'nav open':'nav'}>
        <button onClick={()=>go('home')}>{t.home}</button><button onClick={()=>go('about')}>{t.about}</button><button onClick={()=>go('support')}>{t.support}</button>
<button onClick={()=>go('videos')}>Videos</button>
        <label className="language"><Globe2 size={16}/><select value={lang} onChange={e=>setLang(e.target.value)} aria-label={t.language}>{languages.map(l=><option key={l.code} value={l.code}>{l.label}</option>)}</select></label>
        {signedIn ? <button className="nav-cta" onClick={()=>go('dashboard')}>{t.dashboard}</button> : <><button className="login-link" onClick={()=>go('login')}>{t.login}</button><button className="nav-cta" onClick={()=>go('signup')}>{t.signup}</button></>}
      </nav>
    </header>

    
    {page === 'videos' && (
      <main className="public-videos">
        <section className="section-heading">
          <span className="eyebrow">JOHN MAXWELL TRADING HUB</span>
          <h1>Videos & Learning Resources</h1>
          <p>Explore our trading videos, market insights and educational resources.</p>
        </section>

        <section className="video-grid">
          {videos.filter(video => video.is_published).length === 0 ? (
            <p>No videos are available yet. Please check back soon.</p>
          ) : (
            videos.filter(video => video.is_published).map(video => (
              <article className="video-card" key={video.id}>
                

<div className="video-player">
  {video.video_type === 'upload' && video.playback_url ? (
    <video
      controls
      preload="metadata"
      poster={video.thumbnail_url || undefined}
      src={video.playback_url}
    >
      Your browser does not support video playback.
    </video>
  ) : video.video_type === 'youtube' ? (
    playingVideoId === video.id ? (
      <iframe
        src={`https://www.youtube.com/embed/${video.video_url.split('v=')[1]?.split('&')[0] || video.video_url.split('/').pop().split('?')[0]}?autoplay=1`}
        title={video.title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      ></iframe>
    ) : (
      <button
        className="video-thumbnail-button"
        onClick={() => setPlayingVideoId(video.id)}
        aria-label={`Play ${video.title}`}
      >
        <img
          src={video.thumbnail_url}
          alt={video.title}
          className="video-thumbnail"
        />
        <span className="video-play-icon">▶</span>
      </button>
    )
  ) : (
    <p>Video unavailable.</p>
  )}
</div>


                <div className="video-card-content">
                  <h2>{video.title}</h2>
                  <p>{video.description}</p>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    )}

    {page==='home' && <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> PROFESSIONAL TRADING PORTAL</div><h1>{t.hero.split('. ')[0]}.<br/><em>{t.hero.split('. ').slice(1).join('. ')}</em></h1><p>{t.sub}</p><div className="hero-actions"><button className="gold-btn" onClick={()=>go(signedIn?'dashboard':'signup')}>{t.getStarted}<ArrowUpRight size={18}/></button><button className="text-btn" onClick={()=>go('about')}>{t.learnMore}</button></div><div className="trust-row"><span><ShieldCheck size={17}/> Secure access</span><span><LockKeyhole size={16}/> Private account</span><span><Globe2 size={16}/> Global access</span></div></div>
        <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
<div className="chart-card">
  <div className="chart-head">
    <span>MARKET OVERVIEW</span>
    <span className="live-dot">● MARKET VISUAL</span>
  </div>

  <div className="chart-value">
    Forex <b>Markets</b>
  </div>
  <div className="chart-sub">
    Market movement at a glance
  </div>

  <div className="market-pairs">
    <div><span>EUR/USD</span><b>Forex</b></div>
    <div><span>GBP/USD</span><b>Forex</b></div>
    <div><span>BTC/USD</span><b>Crypto</b></div>
  </div>

  <div className="market-selector">
  <button className={selectedMarket === 'FX:EURUSD' ? 'active' : ''} onClick={() => setSelectedMarket('FX:EURUSD')}>EUR/USD</button>
  <button className={selectedMarket === 'FX:GBPUSD' ? 'active' : ''} onClick={() => setSelectedMarket('FX:GBPUSD')}>GBP/USD</button>
  <button className={selectedMarket === 'BITSTAMP:BTCUSD' ? 'active' : ''} onClick={() => setSelectedMarket('BITSTAMP:BTCUSD')}>BTC/USD</button>
  <button className={selectedMarket === 'BITSTAMP:ETHUSD' ? 'active' : ''} onClick={() => setSelectedMarket('BITSTAMP:ETHUSD')}>ETH/USD</button>
</div>
  <div className="buy-signal-badge">
  <span className="signal-pulse"></span>
  <div>
    <strong>BUY SIGNAL</strong>
    <small>MARKET OPPORTUNITY</small>
  </div>
  <TrendingUp size={25}/>
</div>
<div className="chart-live-frame">
  <iframe
    src={`https://www.tradingview.com/widgetembed/?symbol=${encodeURIComponent(selectedMarket)}&interval=60&hidesidetoolbar=1&symboledit=1&saveimage=0&theme=dark&style=1&timezone=Etc%2FUTC&withdateranges=1&hideideas=1&locale=en`}
    title="Live EUR/USD TradingView Chart"
    width="100%"
    height="240"
    frameBorder="0"
    allowFullScreen
  ></iframe>
</div>
  
    
      

  <div className="chart-foot">
    <span>LIVE MARKET CHART</span>
    <span>FOREX & CRYPTO</span>
  </div>
</div>

<div className="workstation-base">
  <div className="computer-keyboard">
    <span></span><span></span><span></span><span></span>
    <span></span><span></span><span></span><span></span>
  </div>
  <div className="computer-mouse"></div>
</div>

<div className="market-float market-float-one">
  <strong>EUR/USD</strong>
  <span className="up">▲ Bullish movement</span>
</div>

<div className="market-float market-float-two">
  <strong>GBP/USD</strong>
  <span className="down">▼ Bearish movement</span>
</div>

<div className="market-float market-float-three">
  <strong>BTC/USD</strong>
  <span className="up">▲ Market watch</span>
</div>
          
<div className="floating-chip">
  <TrendingUp size={22}/>
  <span>
    MARKET INSIGHT
    <br/>
    <b>Smarter market decisions.</b>
  </span>
</div>
        </div>
      </section>
      <section className="market-ticker">
  <div className="ticker-heading">
    <span className="pulse"></span>
    LIVE MARKET WATCH
  </div>

<div className="tradingview-ticker">
  <tv-ticker-tape
    symbols="FX:EURUSD,FX:GBPUSD,FX:USDJPY,BITSTAMP:BTCUSD,BITSTAMP:ETHUSD"
    hide-chart
    item-size="normal"
  >
    Loading live market data...
  </tv-ticker-tape>
</div>
  <p className="ticker-note">
    Market data powered by TradingView. Quotes may be delayed
    depending on the data provider.
  </p>
</section>
      <section className="features">
  <div className="section-label">ABOUT JOHN MAXWELL TRADING HUB</div>

  <h2>A clearer approach to your trading experience.</h2>

  <p className="about-description">
    John Maxwell Trading Hub is a modern digital platform
dedicated to delivering a seamless and professional client
experience. It brings together essential account information,
trading resources and personalised support in one accessible
environment. Through a commitment to transparency, efficiency
and effective communication, we aim to provide clients with
the tools and information they need to remain informed,
connected and confident in managing their accounts.
  </p>

  <button className="gold-btn" onClick={() => go('about')}>
    READ MORE <ArrowUpRight size={18}/>
  </button>

  <div className="feature-grid">
    <Feature icon={<ShieldCheck/>} title="Secure account access"
      text="Register and sign in through your personal account."/>

    <Feature icon={<LayoutDashboard/>} title="Personal dashboard"
      text="Access your account information and important updates."/>

    <Feature icon={<Globe2/>} title="Global access"
      text="Use the platform across your phone, tablet and computer."/>
  </div>
</section>
      <section className="home-videos">
  <div className="section-label">LEARN WITH JOHN MAXWELL TRADING HUB</div>
  <h2>Knowledge today. Smarter trading tomorrow.</h2>
  <p>Explore educational videos, market insights and practical trading lessons.</p>

  <div className="video-grid">
    {videos.filter(video => video.is_published).slice(0, 3).map(video => (
      <article className="video-card" key={video.id}>
        
<div className="video-player">
  {video.video_type === 'upload' && video.playback_url ? (
    <video
      controls
      preload="metadata"
      poster={video.thumbnail_url || undefined}
      src={video.playback_url}
    />
  ) : video.video_type === 'youtube' ? (
    playingVideoId === video.id ? (
      <iframe
        src={`https://www.youtube.com/embed/${video.video_url.split('v=')[1]?.split('&')[0] || video.video_url.split('/').pop().split('?')[0]}?autoplay=1`}
        title={video.title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      ></iframe>
    ) : (
      <button
        className="video-thumbnail-button"
        onClick={() => setPlayingVideoId(video.id)}
        aria-label={`Play ${video.title}`}
      >
        <img
          src={video.thumbnail_url}
          alt={video.title}
          className="video-thumbnail"
        />
        <span className="video-play-icon">▶</span>
      </button>
    )
  ) : (
    <p>Video unavailable.</p>
  )}
</div>

        <div className="video-card-content">
          <h2>{video.title}</h2>
          <p>{video.description}</p>
        </div>
      </article>
    ))}
  </div>

  <button className="gold-btn" onClick={() => go('videos')}>
    EXPLORE ALL VIDEOS <ArrowUpRight size={18}/>
  </button>
</section>
    </main>}
    
<section className="public-activity">
  <div className="section-label">TRANSACTION UPDATES</div>
  <h2>Recent Client Withdrawals</h2>
  <p className="muted">
    Recent administrator-approved client withdrawals.
  </p>

  {publicWithdrawals.length === 0 && (
    <p className="muted">No approved withdrawals to display yet.</p>
  )}

  {publicWithdrawals.map((item, index) => (
    <div className="public-transaction" key={index}>
      <div>
        <h3>{item.client_name}</h3>
        <p>{new Date(item.reviewed_at).toLocaleDateString()}</p>
      </div>
      <strong>
        {Number(item.amount).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })} {item.currency}
      </strong>
    </div>
  ))}
</section>

<section className="public-activity">
  <div className="section-label">DEPOSIT UPDATES</div>
  <h2>Recent Client Deposits</h2>
  <p className="muted">
    Recent administrator-approved client deposits.
  </p>

  {publicDeposits.length === 0 && (
    <p className="muted">No approved deposits to display yet.</p>
  )}

  {publicDeposits.map((item, index) => (
    <div className="public-transaction" key={index}>
      <div>
        <h3>{item.client_name}</h3>
        <p>{new Date(item.created_at).toLocaleDateString()}</p>
      </div>
      <strong>
        {Number(item.amount).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })} {item.currency}
      </strong>
    </div>
  ))}
</section>
    

    {page==='about' && <main className="simple-page"><div className="eyebrow">ABOUT THE PLATFORM</div><h1>Designed for a more organised trading experience.</h1><p>John Maxwell Trading Hub is a modern digital platform dedicated to delivering a seamless and professional client experience. It brings together essential account information, trading resources and personalised support in one accessible environment. Through a commitment to transparency, efficiency and effective communication, we aim to provide clients with the tools and information they need to remain informed, connected and confident in managing their accounts.</p><button className="gold-btn" onClick={()=>go('signup')}>{t.getStarted}<ArrowUpRight size={18}/></button></main>}
    
{page === 'support' && (
  <main className="simple-page">
    <div className="eyebrow">
      {profile?.role === 'admin' ? 'ADMIN PORTAL' : 'CLIENT PORTAL'}
    </div>

    <h1>{profile?.role === 'admin' ? 'Support Inbox' : "We're here to help."}</h1>

    {profile?.role === 'admin' ? (
      <>
        <p className="muted">Read and respond to messages sent by your clients.</p>

        {adminSupportNotice && (
          <div className="notice">{adminSupportNotice}</div>
        )}

        {adminSupportLoading && <p>Loading support messages...</p>}

        {!adminSupportLoading && adminSupportMessages.length === 0 && (
          <p>No support messages found.</p>
        )}

        {adminSupportMessages.map(item => (
          <div className="admin-section-card" key={item.id}>
            <h3>{item.subject || 'Support request'}</h3>
            <p><strong>Client:</strong> {item.client_name}</p>
            <p>{item.message}</p>
            <small>
              {new Date(item.created_at).toLocaleString()}
            </small>

            {item.reply && (
              <div className="notice">
                <strong>Previous reply:</strong>
                <p>{item.reply}</p>
              </div>
            )}

            <textarea
              value={adminReply[item.id] || ''}
              onChange={e =>
                setAdminReply(prev => ({
                  ...prev,
                  [item.id]: e.target.value
                }))
              }
              placeholder="Write your reply to this client..."
            />

            <button
              className="gold-btn"
              onClick={() => sendAdminSupportReply(item.id)}
            >
              Send Reply
            </button>
          </div>
        ))}
      </>
    ) : (
      <>
        <p>{t.supportText}</p>
        <p>Send us a message through the Support Centre in your dashboard.</p>
      </>
    )}
  </main>
)}
    

    {(page==='login'||page==='signup') && <main className="auth-wrap"><div className="auth-aside"><div className="eyebrow"><ShieldCheck size={16}/> {t.secure}</div><h2>{page==='signup'?'Start with a secure account.':'Your trading space, ready when you are.'}</h2><p>Access your personal portal from your phone, tablet or computer.</p><div className="aside-stats"><span><LockKeyhole/> Protected sign-in</span><span><Globe2/> Multi-language portal</span></div></div><form className="auth-card" onSubmit={submit}><div className="section-label">{page==='signup'?'NEW CLIENT':'CLIENT ACCESS'}</div><h2>{page==='signup'?t.signup:t.login}</h2><p className="muted">{page==='signup'?'Create your secure client account.':'Sign in to continue to your dashboard.'}</p>{page==='signup'&&<Field label={t.fullName} name="fullName" value={form.fullName} onChange={update} placeholder="Your full name"/>}<Field label={t.email} name="email" type="email" value={form.email} onChange={update} placeholder="name@example.com"/><Field label={t.password} name="password" type="password" value={form.password} onChange={update} placeholder="At least 8 characters"/>{page==='signup'&&<Field label={t.confirm} name="confirm" type="password" value={form.confirm} onChange={update} placeholder="Repeat password"/>}<button className="gold-btn full" disabled={busy}>{busy?'Please wait…':page==='signup'?t.create:t.signIn}<ArrowUpRight size={18}/></button>{notice&&<div className="notice" role="status">{notice}</div>}<p className="switch-auth">{page==='signup'?'Already registered?':'New to the hub?'} <button type="button" onClick={()=>go(page==='signup'?'login':'signup')}>{page==='signup'?t.login:t.signup}</button></p>{!isSupabaseConfigured&&<p className="config-hint">{t.noConfig}</p>}</form></main>}

    {page==='dashboard' && profileLoading ? <main className="dashboard"><p>Loading your account...</p></main> : page==='dashboard' && <main className="dashboard"><div className="dash-head"><div><div className="eyebrow">CLIENT PORTAL</div><h1>{t.welcome}{profile?.full_name?`, ${profile.full_name.split(' ')[0]}`:''}</h1><p className="muted">Your secure account space.</p></div><button className="outline-btn" onClick={logout}><LogOut size={16}/>{t.logout}</button></div>{notice && <div className="notice">{notice}</div>}


<div className="client-dashboard-layout">
  <aside className="client-sidebar">
    <div className="client-sidebar-brand">
      <span className="brand-mark">JM</span>
      <div>JOHN MAXWELL<small>TRADING HUB</small></div>
    </div>

    <p className="sidebar-label">MAIN MENU</p>
    <a href="#client-overview">Overview</a>
    <a href="#client-accounts">My Accounts</a>
    <a href="#client-trading">Trading Activity</a>
    <a href="#client-deposits">Deposits</a>
    <a href="#client-withdrawals">Withdrawals</a>
    <a href="#client-transactions">Transaction History</a>
    <a href="#client-support">Support</a>
    <button onClick={logout}>Logout</button>
  </aside>

  <div className="client-dashboard-content">
    
      
<div className="client-overview" id="client-overview">
  <div className="overview-heading">
    <div>
      <span className="section-label">TRADING OVERVIEW</span>
      <h2>Portfolio Performance</h2>
      <p className="muted">Your trading performance at a glance</p>
    </div>
    <span className="market-status">Market Overview</span>
  </div>

  <div className="overview-stats">
    <div className="overview-stat">
  <span>Trading Profit</span>
  <h2 className={totalTradingProfit >= 0 ? 'trade-positive' : 'trade-negative'}>
    {totalTradingProfit >= 0 ? '+' : '-'}$
    {Math.abs(totalTradingProfit).toFixed(2)}
  </h2>
  <small>Recorded trading results</small>
</div>
    <div className="overview-stat">
  <span>Closed Trades</span>
  <h2>{closedTrades.length}</h2>
  <small>Completed positions</small>
</div>
    <div className="overview-stat">
  <span>Open Trades</span>
  <h2>{actualOpenTrades}</h2>
  <small>Currently open positions</small>
</div>
    <div className="overview-stat">
      <span>Win Rate</span>
      <h2>{actualWinRate}%</h2>
      <small>Current positions</small>
    </div>
  </div>

  <div className="trading-preview" id="client-trading">
    <div className="trading-preview-heading">
      <h3>{t.tradingPerformance}</h3>
      <span>Performance history</span>
    </div>
    <div className="performance-chart">
      <svg viewBox="0 0 600 190" role="img" aria-label="Trading performance chart">
        <path d="M0 155 H600 M0 110 H600 M0 65 H600 M0 20 H600" stroke="rgba(255,255,255,.10)" fill="none"/>
        <path d="M0 160 L65 140 L120 148 L180 105 L240 118 L300 80 L365 94 L420 55 L480 70 L540 30 L600 15" stroke="#d4af37" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M0 160 L65 140 L120 148 L180 105 L240 118 L300 80 L365 94 L420 55 L480 70 L540 30 L600 15 L600 190 L0 190 Z" fill="rgba(212,175,55,.10)"/>
      </svg>
    </div>
  </div>

  <div className="trading-preview">
  <div className="trading-preview-heading">
    <h3>{t.openPositions}</h3>
    <span>Current positions</span>
  </div>

  {tradingPositionsLoading ? (
    <p>Loading trading positions...</p>
  ) : tradingPositionsError ? (
    <p>{tradingPositionsError}</p>
  ) : tradingPositions.length === 0 ? (
    <p>No open positions yet.</p>
  ) : (
    tradingPositions.map((trade) => (
      <div className="sample-trade" key={trade.id}>
        <div>
          <strong>{trade.pair}</strong>
          <small>{trade.direction} · {trade.lot_size} lots</small>
        </div>
        <div>
          <small>Entry: {trade.entry_price}</small>
          <strong className={Number(trade.profit_loss) >= 0 ? 'trade-positive' : 'trade-negative'}>
            {Number(trade.profit_loss) >= 0 ? '+' : '-'}$
            {Math.abs(Number(trade.profit_loss)).toFixed(2)}
          </strong>
        </div>
      </div>
    ))
  )}
</div>
  
<div className="dash-grid">

  <div className="dash-card">
    <span className="section-label">{t.myAccounts}</span>
    <h2>{balances.length}</h2>
    <p className="muted">Active currency balances</p>
  </div>

  <div className="dash-card">
    <span className="section-label">DEPOSITS</span>
    <h2>{deposits.length}</h2>
    <p className="muted">Total deposit requests</p>
  </div>

  <div className="dash-card">
    <span className="section-label">WITHDRAWALS</span>
    <h2>{withdrawals.length}</h2>
    <p className="muted">Total withdrawal requests</p>
  </div>

  <div className="dash-card wide">
    <span className="section-label">ACCOUNT STATUS</span>
    <h2>Account Overview</h2>
    <p className="muted">
      Your account balances and transaction records are available below.
    </p>
    <span className="status-pill">
      <span/> Account Connected
    </span>
  </div>

</div>

<div className="dash-card wide" id="client-accounts">
  <h2>{t.myBalances}</h2>
  {balanceError && (
  <p style={{color: 'red'}}>
    Balance error: {balanceError}
  </p>
)}

  {balancesLoading && <p>Loading balances...</p>}

  {!balancesLoading && balances.length === 0 && (
    <p className="muted">Your balances will appear here after a deposit is approved.</p>
  )}

  <div className="balance-grid professional-balances">
    {balances.map(balance => (
      <div className="client-row" key={balance.currency}>
        <h3>{balance.currency}</h3>
        <h2>
          {Number(balance.available_balance).toLocaleString(
            undefined,
            { minimumFractionDigits: 2, maximumFractionDigits: 2 }
          )}
        </h2>
        <span className="muted">{t.availableBalance}</span>
      </div>
    ))}
  </div>
</div>
<div className="dash-card wide" id="client-deposits">
  <h2>{t.makeDeposit}</h2>
  <p className="muted">Submit a deposit request for administrator verification.</p>

  <form onSubmit={submitDeposit}>
    <label>Deposit Amount (USD)</label>
    <input
      type="number"
      min="0.01"
      step="0.01"
      value={depositAmount}
      onChange={e => setDepositAmount(e.target.value)}
      placeholder="Enter amount"
      required
    />

    <label>Currency</label>
    <select
      value={depositCurrency}
      onChange={e => setDepositCurrency(e.target.value)}
    >
      <option value="USD">USD - US Dollar ($)</option>
<option value="BRL">BRL - Brazilian Real (R$)</option>
<option value="EUR">EUR - Euro (€)</option>
<option value="GBP">GBP - British Pound (£)</option>
<option value="NGN">NGN - Nigerian Naira (₦)</option>
    </select>

    <label>Payment Method</label>
    <select
      value={depositMethod}
      onChange={e => setDepositMethod(e.target.value)}
    >
      <option value="bank_transfer">Bank Transfer</option>
      <option value="card">Card</option>
      <option value="crypto">Cryptocurrency</option>
    </select>

    <label>Payment Reference (optional)</label>
    <input
      value={depositReference}
      onChange={e => setDepositReference(e.target.value)}
      placeholder="Enter transaction reference"
    />

    <button type="submit" className="gold-btn">
      Submit Deposit Request
    </button>
  </form>

  {depositNotice && <p className="notice">{depositNotice}</p>}
</div>
      <div className="dash-card wide">
  <h2>{t.depositHistory}</h2>
  <p className="muted">Track the status of your deposit requests.</p>

  {depositsLoading && <p>Loading deposit history...</p>}

  {!depositsLoading && deposits.length === 0 && (
    <p>No deposit history yet.</p>
  )}

  {deposits.map(deposit => (
    <div className="client-row" key={deposit.id}>
      <h3>{deposit.amount} {deposit.currency}</h3>
      <p>Payment Method: {deposit.payment_method}</p>
      <p>Reference: {deposit.payment_reference || 'Not provided'}</p>
      <p>Submitted: {new Date(deposit.created_at).toLocaleDateString()}</p>
      <p>Status: {deposit.status}</p>
    </div>
  ))}
</div>
{profile?.role !== 'admin' && (
  <div className="dash-card wide" id="client-withdrawals">
    <p className="muted">Submit a withdrawal request for administrator review.</p>

    <form onSubmit={submitWithdrawal}>
      <label>Withdrawal Amount</label>
      <input
        type="number"
        min="0.01"
        step="0.01"
        value={withdrawalAmount}
        onChange={e => setWithdrawalAmount(e.target.value)}
        placeholder="Enter amount"
        required
      />

      <label>Currency</label>
      <select
        value={withdrawalCurrency}
        onChange={e => setWithdrawalCurrency(e.target.value)}
      >
        <option value="USD">USD - US Dollar ($)</option>
        <option value="BRL">BRL - Brazilian Real (R$)</option>
        <option value="EUR">EUR - Euro (€)</option>
        <option value="GBP">GBP - British Pound (£)</option>
        <option value="NGN">NGN - Nigerian Naira (₦)</option>
      </select>

      <label>Payment Method</label>
      <select
        value={withdrawalMethod}
        onChange={e => setWithdrawalMethod(e.target.value)}
      >
        <option value="bank_transfer">Bank Transfer</option>
        <option value="crypto">Cryptocurrency</option>
      </select>

      <label>Bank Account or Crypto Wallet Details</label>
      <textarea
        value={withdrawalDetails}
        onChange={e => setWithdrawalDetails(e.target.value)}
        placeholder="Enter your bank account or wallet details"
        required
      />

      <button type="submit" className="gold-btn">
        Submit Withdrawal Request
      </button>
    </form>

    {withdrawalNotice && (
      <p className="notice">{withdrawalNotice}</p>
    )}
  </div>
)}
      {profile?.role !== 'admin' && (
  <div className="dash-card wide">
    <h2>{t.withdrawalHistory}</h2>
    <p className="muted">Track the status of your withdrawal requests.</p>

    {withdrawalsLoading && <p>Loading withdrawal history...</p>}

    {!withdrawalsLoading && withdrawals.length === 0 && (
      <p>{t.noWithdrawalRequests}</p>
    )}

    {withdrawals.map(withdrawal => (
      <div className="client-row" key={withdrawal.id}>
        <h3>{withdrawal.amount} {withdrawal.currency}</h3>
        <p>Payment Method: {withdrawal.payment_method}</p>
        <p>Payment Details: {withdrawal.payment_details}</p>
        <p>Submitted: {new Date(withdrawal.created_at).toLocaleDateString()}</p>
        <p>Status: {withdrawal.status}</p>
      </div>
    ))}
  </div>
)}
      {profile?.role !== 'admin' && (
  <div className="dash-card wide">
    <div>
  <h3>{t.transactionSummary}</h3>

  <div className="transaction-summary">
    {['USD', 'BRL'].map(currency => {
      const currencyTransactions = transactions.filter(
        transaction => transaction.currency === currency
      );

      const totalDeposits = currencyTransactions
        .filter(transaction => transaction.type === 'deposit')
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      const totalWithdrawals = currencyTransactions
        .filter(transaction => transaction.type === 'withdrawal')
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      return (
        <React.Fragment key={currency}>
          <div className="transaction-summary-card">
            <h3>{currency} Deposits</h3>
            <p>Total Deposits: {totalDeposits.toFixed(2)}</p>
          </div>

          <div className="transaction-summary-card">
            <h3>{currency} Withdrawals</h3>
            <p>Total Withdrawals: {totalWithdrawals.toFixed(2)}</p>
          </div>

          <div className="transaction-summary-card">
            <h3>{currency} Net Amount</h3>
            <p className="net-amount">
              {(totalDeposits - totalWithdrawals).toFixed(2)}
            </p>
          </div>
        </React.Fragment>
      );
    })}
  </div>
</div>
    <h2 id="client-transactions">{t.transactionHistory}</h2>
    <p className="muted">
      View your approved deposits and withdrawals.
    </p>

    {transactionsLoading && <p>Loading transactions...</p>}

    {!transactionsLoading && transactions.length === 0 && (
      <p>No transactions yet.</p>
    )}

    {transactions.map(transaction => (
      <div className="client-row" key={transaction.id}>
        <h3>
          {transaction.type === 'deposit' ? 'Deposit' : 'Withdrawal'}
          {' — '}
          {transaction.amount} {transaction.currency}
        </h3>
        <p>{transaction.description}</p>
        <p>
          Date: {new Date(transaction.created_at).toLocaleDateString()}
        </p>
      </div>
    ))}
    </div>
)}
    </div>
  </div>
  </div>
{profile?.role==='admin'&&<button className="gold-btn admin-btn" onClick={()=>go('admin')}>{t.admin}</button>}</main>}
 

{page === 'dashboard' && (
  <section id="client-support" className="dash-card wide">
    <div className="eyebrow">CUSTOMER CARE</div>
    <h2>{t.supportCentre}</h2>
    <p className="muted">
      Need assistance? Contact Maxwell Trade Hub support.
    </p>
    
<h3>My Support Messages</h3>

{supportMessages.length === 0 && (
  <p className="muted">You have no support messages yet.</p>
)}

{supportMessages.map(item => (
  <div className="admin-section-card" key={item.id}>
    <h3>{item.subject}</h3>
    <p>{item.message}</p>

    <small>
      Sent: {new Date(item.created_at).toLocaleString()}
    </small>

    {item.reply ? (
      <div className="notice">
        <strong>Reply from Support Team</strong>
        <p>{item.reply}</p>
        {item.replied_at && (
          <small>
            Replied: {new Date(item.replied_at).toLocaleString()}
          </small>
        )}
      </div>
    ) : (
      <p className="muted">Awaiting a reply from our support team.</p>
    )}
  </div>
))}
    

    <div className="form-group">
      <label>Subject</label>
      <input
        type="text"
        value={supportSubject}
        onChange={e => setSupportSubject(e.target.value)}
        placeholder="What do you need help with?"
      />
    </div>

    <div className="form-group">
      <label>Your Message</label>
      <textarea
        value={supportMessage}
        onChange={e => setSupportMessage(e.target.value)}
        placeholder="Describe your issue..."
        rows="5"
      />
    </div>

    <button
      className="gold-btn"
      onClick={submitSupportMessage}
      disabled={supportLoading}
    >
      {supportLoading ? 'Sending...' : t.sendMessage}
    </button>

    {supportNotice && (
      <p className="muted">{supportNotice}</p>
    )}
  </section>
)}
    
    
{page==='admin' && (
  <main className="admin-layout">
    <aside className="admin-sidebar">
      <div className="brand">
        <span className="brand-mark">JM</span>
        <span>JOHN MAXWELL<small>TRADING HUB</small></span>
      </div>

      <p className="sidebar-label">MAIN MENU</p>
      <a href="#admin-overview">Overview</a>
      <a href="#admin-clients">Clients</a>
      <a href="#admin-deposits">Deposits</a>
      <a href="#admin-withdrawals">Withdrawals</a>
      <a href="#admin-balances">Account Balances</a>
      <a href="#admin-videos">Videos</a>

      <p className="sidebar-label">ACCOUNT</p>
      <button onClick={() => go('dashboard')}>Client Dashboard</button>
      <button onClick={logout}>Logout</button>
    </aside>

    <section className="admin-content">
      <header className="admin-topbar">
        <div>
          <div className="eyebrow">ADMINISTRATION</div>
          <h1>Dashboard Overview</h1>
          <p className="muted">Welcome to your trading business control center.</p>
        </div>
        <span className="status-pill">Administrator</span>
      </header>
      
      <div id="admin-overview" className="admin-stat-grid">
        <div className="admin-stat-card">
          <span>Total Clients</span>
          <h2>{clients.length}</h2>
        </div>
        <div className="admin-stat-card">
          <span>Pending Deposits</span>
          <h2>{deposits.filter(x => x.status === 'pending').length}</h2>
        </div>
        <div className="admin-stat-card">
          <span>Pending Withdrawals</span>
          <h2>{withdrawals.filter(x => x.status === 'pending').length}</h2>
        </div>
        <div className="admin-stat-card">
          <span>Client Accounts</span>
          <h2>{clients.length}</h2>
        </div>
      </div>

      <div className="admin-section-card">
        <h2>Business Overview</h2>
        <p className="muted">
          Your client and transaction activity will appear here.
          Trading performance figures will be added when verified
          trading data is connected.
        </p>
      </div>

      <div id="admin-clients" className="admin-section-card">
        <h2>Registered Clients ({clients.length})</h2>

        {clientsLoading && <p>Loading clients...</p>}
        {clientsError && <p>Unable to load clients: {clientsError}</p>}

        {!clientsLoading && !clientsError && clients.length === 0 && (
          <p>No registered clients found.</p>
        )}

        {clients.map(client => (
          <div className="admin-record" key={client.id}>
            <div>
              <h3>{client.full_name || 'Unnamed client'}</h3>
              <p>{client.role}</p>
              <small>
                Registered: {new Date(client.created_at).toLocaleDateString()}
              </small>
            </div>
            <button className="outline-btn" onClick={() => setSelectedClient(client)}>
              View Details
            </button>
          </div>
        ))}

        
        {selectedClient && (
          <div className="admin-record">
            <div>
              <h3>Client Details</h3>
              <p>Name: {selectedClient.full_name || 'Unnamed client'}</p>
              <p>Role: {selectedClient.role}</p>
              <p>Client ID: {selectedClient.id}</p>
              <p>Registered: {new Date(selectedClient.created_at).toLocaleDateString()}</p>
            </div>
            <button className="outline-btn" onClick={() => setSelectedClient(null)}>
              Close Details
            </button>
          </div>
        )}
      </div>

      <div id="admin-balances" className="admin-section-card">
        <h2>Credit Client Balance</h2>

        {!selectedClient && (
          <p className="muted">Select a client using View Details above.</p>
        )}

        {selectedClient && (
          <>
            <p>Selected Client: {selectedClient.full_name || 'Unnamed client'}</p>

            {adminBalancesLoading && <p>Loading balances...</p>}
            {adminBalancesError && <p>Balance error: {adminBalancesError}</p>}

            {adminClientBalances.map(balance => (
              <div className="admin-record" key={balance.currency}>
                <strong>{balance.currency}</strong>
                <span>
                  {Number(balance.available_balance).toFixed(2)}
                </span>
              </div>
            ))}

            <label>Credit Amount</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={creditAmount}
              onChange={e => setCreditAmount(e.target.value)}
              placeholder="Enter amount"
            />

            <label>Currency</label>
            <select value={creditCurrency} onChange={e => setCreditCurrency(e.target.value)}>
              <option value="USD">USD</option>
              <option value="BRL">BRL</option>
              <option value="TEST">TEST</option>
            </select>

            <label>Reason for Credit</label>
            <input
              value={creditReason}
              onChange={e => setCreditReason(e.target.value)}
              placeholder="Enter reason"
            />

            <button className="gold-btn" onClick={creditClientBalance}>
              Credit Client Account
            </button>

            <button className="outline-btn" onClick={testEmailNotification}>
              Send Test Email
            </button>
          </>
        )}

        {creditNotice && <p className="notice">{creditNotice}</p>}
      </div>

      <div id="admin-deposits" className="admin-section-card">
        <h2>Deposit Requests</h2>
        {depositsLoading && <p>Loading deposits...</p>}
        {!depositsLoading && deposits.length === 0 && <p>{t.noDepositRequests}</p>}

        {deposits.map(deposit => (
          <div className="admin-record" key={deposit.id}>
            <div>
              <h3>{deposit.amount} {deposit.currency}</h3>
              <p>Payment: {deposit.payment_method}</p>
              <p>Reference: {deposit.payment_reference || 'Not provided'}</p>
              <p>Status: {deposit.status}</p>
            </div>
            {deposit.status === 'pending' && (
              <div className="action-row">
                <button className="gold-btn" onClick={() => updateDepositStatus(deposit.id, 'approved')}>Approve</button>
                <button className="outline-btn" onClick={() => updateDepositStatus(deposit.id, 'rejected')}>Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div id="admin-withdrawals" className="admin-section-card">
        <h2>Withdrawal Requests</h2>
        {withdrawalsLoading && <p>Loading withdrawals...</p>}
        {!withdrawalsLoading && withdrawals.length === 0 && <p>{t.noWithdrawalRequests}</p>}

        {withdrawals.map(withdrawal => (
          <div className="admin-record" key={withdrawal.id}>
            <div>
              <h3>{withdrawal.amount} {withdrawal.currency}</h3>
              <p>Payment: {withdrawal.payment_method}</p>
              <p>Payment details: {withdrawal.payment_details}</p>
              <p>Status: {withdrawal.status}</p>
              <p>Submitted: {new Date(withdrawal.created_at).toLocaleDateString()}</p>
            </div>
            {withdrawal.status === 'pending' && (
              <div className="action-row">
                <button className="gold-btn" onClick={() => updateWithdrawalStatus(withdrawal.id, 'approved')}>Approve</button>
                <button className="outline-btn" onClick={() => updateWithdrawalStatus(withdrawal.id, 'rejected')}>Reject</button>
              </div>
                  
            )}
          </div>
        ))}
        </div>
        {selectedClient && (
  <div className="admin-section-card">
    <h2>Trading Management</h2>
    <p>Manage trading positions for {selectedClient.full_name}.</p>

    <label>Currency Pair</label>
    <select
      value={tradePair}
      onChange={e => setTradePair(e.target.value)}
    >
      <option value="EUR/USD">EUR/USD</option>
      <option value="GBP/USD">GBP/USD</option>
      <option value="USD/JPY">USD/JPY</option>
      <option value="AUD/USD">AUD/USD</option>
      <option value="BTC/USD">BTC/USD</option>
      <option value="ETH/USD">ETH/USD</option>
    </select>

    <label>Trade Direction</label>
    <select
      value={tradeDirection}
      onChange={e => setTradeDirection(e.target.value)}
    >
      <option value="BUY">BUY</option>
      <option value="SELL">SELL</option>
    </select>

    <label>Lot Size</label>
    <input
      type="number"
      step="0.01"
      value={tradeLotSize}
      onChange={e => setTradeLotSize(e.target.value)}
      placeholder="e.g. 0.20"
    />

    <label>Entry Price</label>
    <input
      type="number"
      step="any"
      value={tradeEntryPrice}
      onChange={e => setTradeEntryPrice(e.target.value)}
      placeholder="e.g. 1.0820"
    />

    <label>Profit or Loss (USD)</label>
    <input
      type="number"
      step="0.01"
      value={tradeProfitLoss}
      onChange={e => setTradeProfitLoss(e.target.value)}
      placeholder="e.g. 185.00 or -28.00"
    />

    <button
      className="primary-btn"
      onClick={saveTradingPosition}
      disabled={tradeSaving}
    >
      {tradeSaving ? 'Saving...' : 'Add Trading Position'}
    </button>

    {tradeNotice && <p>{tradeNotice}</p>}

    <h3>Client Trading Positions</h3>

    {adminTradingLoading && <p>Loading positions...</p>}

    {!adminTradingLoading && adminTradingPositions.length === 0 && (
      <p>No trading positions recorded.</p>
    )}

    {adminTradingPositions.map(trade => (
  <div className="admin-record" key={trade.id}>
    <div>
      <strong>{trade.pair}</strong>
      <p>{trade.direction} · {trade.lot_size} lots</p>
      <p>Entry: {trade.entry_price}</p>
      <p>Profit/Loss: ${Number(trade.profit_loss).toFixed(2)}</p>
      <small>Status: {trade.status}</small>

      {trade.status === 'open' && (
        <div className="trade-edit">
          <input
            type="number"
            step="0.01"
            placeholder="Enter final profit or loss"
            value={editingTradeId === trade.id ? editingProfitLoss : ''}
            onChange={e => {
              setEditingTradeId(trade.id);
              setEditingProfitLoss(e.target.value);
            }}
          />


          <button
  className="gold-btn"
  disabled={updatingTrade || editingTradeId !== trade.id || editingProfitLoss === ''}
  onClick={() => updateTradingPosition(trade.id)}
>
  {updatingTrade ? 'Updating...' : 'Update P/L'}
</button>

<button
  className="gold-btn"
  disabled={updatingTrade || editingTradeId !== trade.id || editingProfitLoss === ''}
  onClick={() => closeTradingPosition(trade.id)}
>
  {updatingTrade ? 'Processing...' : 'Close Trade'}
</button>
        </div>
      )}
    </div>
  </div>
))}
  </div>
)}
      


      
      <div id="admin-videos" className="admin-section-card">
        <h2>Video Management</h2>
        <p className="muted">
          Upload MP4 videos or add YouTube links for your visitors and clients.
        </p>

        <label>Video Title</label>
        <input
          value={videoTitle}
          onChange={e => setVideoTitle(e.target.value)}
          placeholder="Enter video title"
        />

        <label>Video Description</label>
        <textarea
          value={videoDescription}
          onChange={e => setVideoDescription(e.target.value)}
          placeholder="Describe this video..."
          rows="3"
        />
        <label>Thumbnail Image URL (Optional)</label>
<input
  value={videoThumbnailUrl}
  onChange={e => setVideoThumbnailUrl(e.target.value)}
  placeholder="Paste thumbnail image URL"
 />

        <label>Video Type</label>
        <select value={videoType} onChange={e => setVideoType(e.target.value)}>
          <option value="upload">Upload MP4 Video</option>
          <option value="youtube">YouTube Link</option>
        </select>

        {videoType === 'upload' ? (
          <>
            <label>Select MP4 Video (Maximum 50 MB)</label>
            <input
              type="file"
              accept="video/mp4"
              onChange={e => setVideoFile(e.target.files?.[0] || null)}
            />
          </>
        ) : (
          <>
            <label>YouTube URL</label>
            <input
              value={youtubeUrl}
              onChange={e => setYoutubeUrl(e.target.value)}
              placeholder="Paste YouTube video link"
            />
          </>
        )}

        <button className="gold-btn" onClick={saveVideo} disabled={videoLoading}>
          {videoLoading ? 'Saving Video...' : 'Save Video'}
        </button>

        {videoNotice && <p className="notice">{videoNotice}</p>}

        <h3>Uploaded Videos</h3>

        {videos.length === 0 && <p className="muted">No videos added yet.</p>}

        {videos.map(video => (
          <div className="admin-record" key={video.id}>
            <div>
              <h3>{video.title}</h3>
              <p>{video.description}</p>
              <p>Status: {video.is_published ? 'Published' : 'Unpublished'}</p>
            </div>
            <div className="action-row">
              <button className="gold-btn" onClick={() => toggleVideoPublish(video)}>
                {video.is_published ? 'Unpublish' : 'Publish'}
              </button>
              <button className="outline-btn" onClick={() => deleteVideo(video)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  </main>
)}
    
  
    <footer><div className="brand footer-brand"><span className="brand-mark">JM</span><span>JOHN MAXWELL<small>TRADING HUB</small></span></div><span>© {new Date().getFullYear()} John Maxwell Trading Hub. All rights reserved.</span><span className="footer-secure"><ShieldCheck size={15}/> Secure client portal</span></footer>
  </div>;
}
function Feature({icon,title,text}) { return <article className="feature-card"><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>; }
function Field({label,name,type='text',value,onChange,placeholder}) { return <label className="field"><span>{label}</span><input required name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} minLength={type==='password'?8:undefined}/></label>; }
