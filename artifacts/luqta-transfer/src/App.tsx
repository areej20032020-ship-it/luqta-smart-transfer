import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';
import {
  Bell, CheckCircle, Zap, Eye, RefreshCw,
  Shield, Clock, ChevronLeft,
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';

// ─── Types ────────────────────────────────────────────────────────────────────
type Screen = 'home' | 'details' | 'monitoring' | 'execution';

// ─── Mock data ────────────────────────────────────────────────────────────────
const CHART_DATA = [
  { day: 'السبت',    rate: 3.78 },
  { day: 'الأحد',    rate: 3.76 },
  { day: 'الإثنين',  rate: 3.75 },
  { day: 'الثلاثاء', rate: 3.72 },
  { day: 'الأربعاء', rate: 3.70 },
  { day: 'الخميس',   rate: 3.68 },
  { day: 'الجمعة',   rate: 3.65 },
];
const CURRENT_RATE = 3.65;
const BEST_RATE    = 3.78;

// ─── Framer Motion variants ───────────────────────────────────────────────────
const pageVariants = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit:    { opacity: 0, x: -30, transition: { duration: 0.2 } },
};

// ─── Shared sub-components ────────────────────────────────────────────────────

/** Alinma coral diagonal parallelograms — identity background art */
const GeometricBg: React.FC = () => (
  <div
    className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    aria-hidden="true"
  >
    <div style={{
      position: 'absolute', left: 0, top: 0,
      width: '58%', height: '120%',
      background: '#C97B6B', opacity: 0.85,
      transform: 'translateX(-28%) skewX(-10deg)',
      transformOrigin: 'top left',
    }} />
    <div style={{
      position: 'absolute', left: 0, top: '8%',
      width: '42%', height: '100%',
      background: '#A8594A', opacity: 0.65,
      transform: 'translateX(-10%) skewX(-10deg)',
      transformOrigin: 'top left',
    }} />
  </div>
);

/** Top navigation bar used on inner screens */
const NavBar: React.FC<{
  title: string;
  onBack?: () => void;
  backTestId?: string;
}> = ({ title, onBack, backTestId }) => (
  <header className="flex items-center justify-between px-5 py-4 bg-[#0B1D3A] shrink-0 z-20 relative">
    <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', position: 'absolute', bottom: 0, left: 0, right: 0 }} />
    {/* Logo */}
    <div className="flex items-center gap-2">
      <div style={{
        width: 34, height: 34, background: '#C97B6B', borderRadius: 6,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 800, color: 'white', fontSize: 15,
      }}>إ</div>
      <span style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>بنك إنماء</span>
    </div>
    {/* Centered title */}
    <span style={{
      color: 'white', fontWeight: 700, fontSize: 16,
      position: 'absolute', left: '50%', transform: 'translateX(-50%)',
      whiteSpace: 'nowrap',
    }}>{title}</span>
    {/* Back button */}
    {onBack ? (
      <button
        onClick={onBack}
        data-testid={backTestId}
        style={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 4, fontSize: 13 }}
      >
        <ChevronLeft size={16} /> رجوع
      </button>
    ) : (
      <div style={{ width: 60 }} />
    )}
  </header>
);

/** 3-step progress bar — navy bg, coral active/done */
const StepBar: React.FC<{ step: 1 | 2 | 3 }> = ({ step }) => {
  const steps = ['التفاصيل', 'المراقبة', 'التنفيذ'];
  return (
    <div style={{ background: '#0B1D3A', padding: '12px 24px 16px', display: 'flex', alignItems: 'flex-start', gap: 0 }} className="z-10 relative shrink-0">
      {steps.map((label, i) => {
        const n    = i + 1;
        const done = step > n;
        const active = step === n;
        return (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: done || active ? '#C97B6B' : 'rgba(255,255,255,0.1)',
                border: active ? '2px solid #D9968A' : done ? 'none' : '2px solid rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: 12, fontWeight: 700,
                boxShadow: active ? '0 0 0 4px rgba(201,123,107,0.25)' : 'none',
              }}>
                {done ? <CheckCircle size={14} /> : n}
              </div>
              <span style={{ color: active || done ? '#D9968A' : 'rgba(255,255,255,0.3)', fontSize: 10, marginTop: 5, fontWeight: 600 }}>
                {label}
              </span>
            </div>
            {i < 2 && (
              <div style={{
                flex: 1, height: 2,
                background: done ? '#C97B6B' : 'rgba(255,255,255,0.1)',
                marginTop: 14, marginRight: 8, marginLeft: 8, borderRadius: 2,
                transition: 'background 0.4s',
              }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Recharts tooltip styled to match navy theme */
const ChartTooltip: React.FC<{ active?: boolean; payload?: any[]; label?: string }> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#0B1D3A', border: '1px solid rgba(201,123,107,0.3)', borderRadius: 12, padding: '8px 14px', direction: 'rtl' }}>
      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, marginBottom: 2 }}>{label}</div>
      <div style={{ color: '#C97B6B', fontWeight: 800, fontSize: 16 }}>{payload[0].value}</div>
    </div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [showAlert, setShowAlert] = useState(false);
  const [transferData, setTransferData] = useState({
    amount: '5000',
    fromCurrency: 'SAR',
    toCurrency: 'USD',
    country: 'الولايات المتحدة',
    waitingPeriod: '5',
    autoTransfer: true,
  });

  const amountNum       = parseFloat(transferData.amount.replace(/,/g, '') || '0');
  const expectedSavings = ((BEST_RATE - CURRENT_RATE) * amountNum).toFixed(0);

  // Auto-show alert after 4 s on monitoring screen
  useEffect(() => {
    if (currentScreen === 'monitoring') {
      const t = setTimeout(() => setShowAlert(true), 4000);
      return () => clearTimeout(t);
    } else {
      setShowAlert(false);
    }
  }, [currentScreen]);

  // ── Screen 1: Home ──────────────────────────────────────────────────────────
  const HomeScreen = (
    <motion.div
      key="home"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex-1 overflow-y-auto hide-scroll flex flex-col bg-[#0B1D3A]"
    >
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-[34px] h-[34px] bg-[#C97B6B] rounded-md flex items-center justify-center font-extrabold text-white text-[15px]">إ</div>
          <span className="text-white font-bold text-base">بنك إنماء</span>
        </div>
        <button className="bg-[#C97B6B] text-white rounded-full px-4 py-1.5 text-sm font-bold">
          تسجيل الدخول
        </button>
      </div>

      {/* Hero with coral shapes */}
      <div className="relative min-h-[340px] overflow-hidden">
        <GeometricBg />
        <div className="relative z-10 px-6 pt-8 pb-12 text-right">
          <div className="inline-flex bg-[#C97B6B]/20 border border-[#C97B6B]/40 text-[#D9968A] rounded-full px-3 py-1 text-xs font-bold mb-4">
            خدمة حصرية من بنك إنماء
          </div>
          <h1 className="text-4xl font-extrabold text-white leading-tight mb-2">
            لقطة<br />
            <span className="text-[#C97B6B]">للتحويل الذكي</span>
          </h1>
          <p className="text-white/70 text-sm leading-relaxed mt-3 max-w-[220px] mr-0 ml-auto text-right">
            نراقب أسعار الصرف ونُنفّذ تحويلك عند الوصول للسعر المثالي — تلقائياً
          </p>
          <div className="flex gap-6 mt-8 justify-end">
            {[['٣م+', 'عميل'], ['٩٩.٩٪', 'دقة'], ['٠', 'رسوم']].map(([val, lbl]) => (
              <div key={lbl} className="text-right">
                <div className="text-[#C97B6B] font-bold text-lg">{val}</div>
                <div className="text-white/50 text-xs mt-0.5">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-[#F5E6E3] pt-8 pb-4 px-5 flex-1">
        <h2 className="text-[#0B1D3A] font-bold text-base mb-5 text-right">كيف تعمل الخدمة؟</h2>
        {[
          { icon: <Eye className="text-[#C97B6B] w-5 h-5" />, title: 'مراقبة ذكية', desc: 'نتابع سعر الصرف على مدار الساعة ونرصد أفضل الفرص' },
          { icon: <Bell className="text-[#C97B6B] w-5 h-5" />, title: 'تنبيه فوري',  desc: 'نُبلّغك في اللحظة المناسبة بأفضل سعر متاح' },
          { icon: <Zap  className="text-[#C97B6B] w-5 h-5" />, title: 'تحويل تلقائي', desc: 'ننفّذ التحويل دون الحاجة لتدخل منك' },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="flex items-start gap-4 mb-5 text-right">
            <div className="w-11 h-11 bg-[#0B1D3A] rounded-xl flex items-center justify-center shrink-0">
              {icon}
            </div>
            <div>
              <div className="text-[#0B1D3A] font-bold text-sm">{title}</div>
              <div className="text-gray-500 text-xs mt-0.5">{desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="px-5 pb-10 bg-[#F5E6E3]">
        <motion.button
          data-testid="start-transfer-btn"
          onClick={() => setCurrentScreen('details')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#0B1D3A] text-white rounded-full py-4 font-bold text-base"
        >
          ابدأ التحويل الذكي ←
        </motion.button>
        <div className="flex gap-6 justify-center mt-4 text-xs text-gray-400">
          <div className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> مرخص من ساما</div>
          <div className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> دعم ٢٤/٧</div>
        </div>
      </div>
    </motion.div>
  );

  // ── Screen 2: Transfer Details ───────────────────────────────────────────────
  const DetailsScreen = (
    <motion.div
      key="details"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex-1 flex flex-col bg-[#F5E6E3] overflow-hidden"
    >
      <NavBar title="تفاصيل التحويل" onBack={() => setCurrentScreen('home')} backTestId="back-to-home-btn" />
      <StepBar step={1} />

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 pb-28 text-right hide-scroll">

        {/* Amount */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="text-xs text-gray-400 font-bold mb-3 tracking-wide">مبلغ التحويل</div>
          <input
            type="number"
            data-testid="transfer-amount-input"
            value={transferData.amount}
            onChange={e => setTransferData({ ...transferData, amount: e.target.value })}
            className="text-4xl font-extrabold text-[#0B1D3A] text-right border-none outline-none w-full bg-transparent"
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-gray-400">الحد: ٥٠٠ — ٥٠,٠٠٠ ريال</span>
            <span className="bg-[#0B1D3A]/8 text-[#0B1D3A] rounded-full px-3 py-1 text-xs font-bold">ريال سعودي</span>
          </div>
        </div>

        {/* Currencies */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="text-xs text-gray-400 font-bold mb-3 tracking-wide">عملة التحويل</div>
          <div className="flex gap-2 items-center">
            <Select value={transferData.fromCurrency} onValueChange={v => setTransferData({ ...transferData, fromCurrency: v })}>
              <SelectTrigger data-testid="from-currency-select" className="bg-[#F5E6E3] border-0 rounded-xl h-12 flex-1 font-bold text-[#0B1D3A]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent dir="rtl">
                <SelectItem value="SAR">SAR — ريال سعودي</SelectItem>
                <SelectItem value="AED">AED — درهم إماراتي</SelectItem>
                <SelectItem value="KWD">KWD — دينار كويتي</SelectItem>
              </SelectContent>
            </Select>
            <button className="w-9 h-9 bg-[#0B1D3A] rounded-full flex items-center justify-center text-white shrink-0">
              <RefreshCw size={14} />
            </button>
            <Select value={transferData.toCurrency} onValueChange={v => setTransferData({ ...transferData, toCurrency: v })}>
              <SelectTrigger data-testid="to-currency-select" className="bg-[#F5E6E3] border-0 rounded-xl h-12 flex-1 font-bold text-[#0B1D3A]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent dir="rtl">
                <SelectItem value="USD">USD — دولار أمريكي</SelectItem>
                <SelectItem value="EUR">EUR — يورو</SelectItem>
                <SelectItem value="GBP">GBP — جنيه إسترليني</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="mt-3">
            <span className="bg-[#C97B6B]/10 text-[#C97B6B] rounded-lg px-3 py-1.5 text-xs font-bold inline-flex">
              ١ ريال = ٠.٢٧ دولار &bull; سعر حي
            </span>
          </div>
        </div>

        {/* Country + Waiting period */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="text-xs text-gray-400 font-bold mb-2 tracking-wide">الدولة المستقبِلة</div>
          <Select value={transferData.country} onValueChange={v => setTransferData({ ...transferData, country: v })}>
            <SelectTrigger data-testid="country-select" className="bg-[#F5E6E3] border-0 rounded-xl h-12 font-bold text-[#0B1D3A]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent dir="rtl">
              <SelectItem value="الولايات المتحدة">الولايات المتحدة</SelectItem>
              <SelectItem value="بريطانيا">بريطانيا</SelectItem>
              <SelectItem value="ألمانيا">ألمانيا</SelectItem>
              <SelectItem value="كندا">كندا</SelectItem>
            </SelectContent>
          </Select>
          <div className="h-px bg-gray-100 my-4" />
          <div className="text-xs text-gray-400 font-bold mb-2 tracking-wide">مدة الانتظار</div>
          <Select value={transferData.waitingPeriod} onValueChange={v => setTransferData({ ...transferData, waitingPeriod: v })}>
            <SelectTrigger data-testid="waiting-period-select" className="bg-[#F5E6E3] border-0 rounded-xl h-12 font-bold text-[#0B1D3A]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent dir="rtl">
              <SelectItem value="3">٣ أيام</SelectItem>
              <SelectItem value="5">٥ أيام</SelectItem>
              <SelectItem value="7">أسبوع واحد</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Auto transfer toggle */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
          <div>
            <div className="font-bold text-[#0B1D3A]">التحويل التلقائي</div>
            <div className="text-xs text-gray-400 mt-0.5">ننفّذ التحويل عند أفضل سعر</div>
          </div>
          <div dir="ltr">
            <Switch
              data-testid="auto-transfer-toggle"
              checked={transferData.autoTransfer}
              onCheckedChange={v => setTransferData({ ...transferData, autoTransfer: v })}
              className="data-[state=checked]:bg-[#C97B6B]"
            />
          </div>
        </div>

        {/* Summary */}
        <div className="bg-[#0B1D3A] rounded-2xl p-5 text-white">
          <div className="text-xs text-white/50 font-bold mb-3 tracking-wide">ملخص التحويل</div>
          {[
            ['المبلغ', `${Number(transferData.amount || 0).toLocaleString('ar-SA')} ريال`],
            ['المستلم تقريباً', `~${(amountNum * CURRENT_RATE).toFixed(0)} دولار`],
            ['الرسوم', 'مجاناً ٠٪'],
          ].map(([k, v], i) => (
            <div key={k} className="flex justify-between text-sm mb-2">
              <span className="text-white/70">{k}</span>
              <span className={`font-bold ${i === 2 ? 'text-[#C97B6B]' : ''}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed CTA */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#0B1D3A] px-4 py-4 border-t border-white/10 z-20">
        <motion.button
          data-testid="monitor-rate-btn"
          onClick={() => setCurrentScreen('monitoring')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#C97B6B] text-white rounded-full py-4 font-bold text-base"
        >
          بدء المراقبة
        </motion.button>
      </div>
    </motion.div>
  );

  // ── Screen 3: FX Monitoring ──────────────────────────────────────────────────
  const MonitoringScreen = (
    <motion.div
      key="monitoring"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex-1 flex flex-col bg-[#0B1D3A] overflow-hidden relative"
    >
      <GeometricBg />
      <NavBar title="مراقبة السعر" onBack={() => setCurrentScreen('details')} backTestId="back-to-details-btn" />
      <StepBar step={2} />

      <div className="flex-1 overflow-y-auto px-4 py-5 pb-32 space-y-4 text-right hide-scroll relative z-10">

        {/* Live status */}
        <div className="flex justify-center">
          <div className="bg-[#C97B6B]/15 border border-[#C97B6B]/30 rounded-full px-5 py-2 inline-flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#C97B6B] animate-pulse" />
            <span className="text-[#D9968A] text-sm font-bold">جارٍ مراقبة السعر...</span>
          </div>
        </div>

        {/* Rate cards */}
        <div className="flex gap-3">
          <div className="bg-[#C97B6B] rounded-2xl p-5 flex-1" data-testid="best-rate-display">
            <div className="text-white/80 text-xs font-bold">أفضل سعر</div>
            <div className="text-4xl font-extrabold text-white mt-1">٣.٧٨</div>
            <div className="text-white/60 text-xs mt-1">ريال/دولار</div>
            <div className="bg-white/20 text-white rounded-full px-2 py-0.5 text-[10px] font-bold mt-2 inline-block">
              الهدف
            </div>
          </div>
          <div className="bg-[#122244] border border-[#1A3060] rounded-2xl p-5 flex-1" data-testid="current-rate-display">
            <div className="text-white/60 text-xs font-bold">السعر الحالي</div>
            <div className="text-4xl font-extrabold text-white mt-1">٣.٦٥</div>
            <div className="text-white/40 text-xs mt-1">ريال/دولار</div>
            <div className="bg-emerald-500/20 text-emerald-400 rounded-full px-2 py-0.5 text-[10px] font-bold mt-2 inline-block">
              ↑ مباشر
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-[#122244] border border-[#1A3060] rounded-2xl p-5" data-testid="exchange-rate-chart">
          <div className="flex justify-between items-center mb-4">
            <div className="text-white font-bold text-sm">آخر ٧ أيام</div>
            <div className="text-white/40 text-xs font-mono">SAR/USD</div>
          </div>
          <div dir="ltr" className="h-[160px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA} margin={{ top: 10, right: 0, left: -30, bottom: 0 }}>
                <defs>
                  <linearGradient id="coralGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="20%" stopColor="#C97B6B" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#C97B6B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 9, fontFamily: 'Tajawal' }}
                />
                <YAxis
                  domain={[3.60, 3.82]}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={v => v.toFixed(2)}
                  tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 9 }}
                />
                <Tooltip content={<ChartTooltip />} />
                <ReferenceLine y={3.78} stroke="#C97B6B" strokeDasharray="5 3" strokeWidth={1.5} />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#C97B6B"
                  strokeWidth={2.5}
                  fill="url(#coralGrad)"
                  dot={false}
                  activeDot={{ r: 5, fill: '#C97B6B', stroke: '#0B1D3A', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings */}
        <div
          className="bg-[#C97B6B]/15 border border-[#C97B6B]/30 rounded-2xl p-5 flex items-center justify-between"
          data-testid="expected-savings-display"
        >
          <div>
            <div className="text-[#D9968A] text-xs font-bold">التوفير المتوقع</div>
            <div className="text-white/40 text-xs mt-0.5">مقارنةً بالسعر الحالي</div>
          </div>
          <div className="text-2xl font-extrabold text-[#C97B6B]">{expectedSavings} ريال</div>
        </div>

        {/* Manual alert trigger */}
        <button
          data-testid="view-alert-btn"
          onClick={() => setShowAlert(true)}
          className="border border-[#C97B6B]/40 text-[#D9968A] rounded-full py-3.5 w-full font-bold text-sm bg-transparent transition-colors hover:bg-white/5"
        >
          عرض التنبيه الذكي
        </button>
      </div>

      {/* Fixed CTA */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#0B1D3A] px-4 py-4 border-t border-white/10 z-20">
        <motion.button
          onClick={() => setCurrentScreen('execution')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#C97B6B] text-white rounded-full py-4 font-bold text-base"
        >
          تنفيذ التحويل الآن
        </motion.button>
      </div>

      {/* Smart Alert Modal */}
      <AnimatePresence>
        {showAlert && (
          <div className="absolute inset-0 bg-[#0B1D3A]/80 backdrop-blur-sm z-50 flex items-end">
            <motion.div
              initial={{ y: 400, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 400, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="bg-[#122244] rounded-t-3xl border-t border-x border-[#C97B6B]/30 w-full p-8 relative"
            >
              <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-6" />

              <div className="w-16 h-16 bg-[#C97B6B] rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Bell size={28} color="white" />
              </div>

              <div className="bg-[#C97B6B]/20 text-[#D9968A] rounded-full px-4 py-1 text-xs font-bold text-center mx-auto block w-fit mb-4">
                فرصة ذهبية
              </div>

              <div data-testid="alert-title" className="text-white font-bold text-xl text-center leading-snug">
                تم العثور على فرصة تحويل أفضل!
              </div>

              <div className="bg-[#0B1D3A] rounded-2xl p-5 mt-5 space-y-3 text-right">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">السعر السابق:</span>
                  <span className="text-white/40 line-through">٣.٧٨</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">السعر الآن:</span>
                  <span className="text-emerald-400 font-bold">٣.٦٥</span>
                </div>
              </div>

              <div className="mt-5 text-center" data-testid="alert-savings-amount">
                <div className="text-white/60 text-sm">ستوفر</div>
                <div className="text-3xl font-extrabold text-[#C97B6B] mt-1">{expectedSavings} ريال</div>
              </div>

              <button
                data-testid="proceed-to-execution-btn"
                onClick={() => setCurrentScreen('execution')}
                className="mt-6 w-full bg-[#C97B6B] text-white rounded-full py-4 font-bold text-base"
              >
                متابعة التحويل
              </button>

              <button
                data-testid="back-to-monitoring-btn"
                onClick={() => setShowAlert(false)}
                className="mt-3 w-full text-center text-white/50 text-sm py-2 font-bold"
              >
                العودة للمراقبة
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  // ── Screen 4: Success / Execution ────────────────────────────────────────────
  const ExecutionScreen = (
    <motion.div
      key="execution"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex-1 flex flex-col items-center justify-center relative overflow-hidden bg-[#0B1D3A] px-6 py-12 hide-scroll overflow-y-auto"
    >
      <GeometricBg />

      <div className="relative z-10 w-full max-w-xs mx-auto text-center flex flex-col items-center">
        {/* Animated checkmark */}
        <div className="relative">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.15 }}
            className="w-20 h-20 bg-[#C97B6B] rounded-2xl rotate-3 flex items-center justify-center mx-auto relative z-10"
          >
            <CheckCircle size={36} color="white" strokeWidth={2.5} className="-rotate-3" />
          </motion.div>
          <div className="w-20 h-20 bg-[#C97B6B]/20 rounded-2xl absolute top-1 left-2 z-0" />
        </div>

        <h2 data-testid="success-title" className="mt-6 text-white text-2xl font-extrabold">
          تم التحويل بنجاح
        </h2>
        <p className="text-white/60 text-sm mt-2">
          تم تنفيذ تحويلك بأفضل سعر صرف متاح
        </p>

        {/* Summary card */}
        <div className="bg-[#122244] border border-[#1A3060] rounded-2xl p-6 mt-8 w-full text-right">
          <div className="h-0.5 w-12 bg-[#C97B6B] mr-0 ml-auto mb-5 rounded-full" />
          {[
            ['المبلغ المُحوَّل', `${Number(transferData.amount || 5000).toLocaleString('ar-SA')} ريال`],
            ['سعر الصرف', '٣.٦٥'],
            ['المبلغ المستلم', `${(amountNum * CURRENT_RATE).toFixed(0)} دولار`],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between items-baseline py-3 border-b border-white/5 text-sm">
              <span className="text-white/50">{k}</span>
              <span className="text-white font-bold">{v}</span>
            </div>
          ))}
          <div
            className="bg-[#C97B6B]/15 border border-[#C97B6B]/25 rounded-xl p-3 mt-3 flex justify-between items-center"
            data-testid="execution-savings-display"
          >
            <span className="text-[#D9968A] font-bold text-sm">وُفِّر لك</span>
            <span className="text-[#C97B6B] text-xl font-extrabold">{expectedSavings} ريال</span>
          </div>
        </div>

        {/* Transaction ID */}
        <div className="bg-[#0B1D3A] border border-white/5 rounded-xl px-4 py-3 mt-4 text-center w-full">
          <div className="text-white/40 text-xs font-mono">TRF-٢٠٢٤-٠٨٧٤٣٢</div>
          <div className="text-white/30 text-xs mt-0.5">اليوم، ٩:٤٧ صباحاً</div>
        </div>

        {/* Action buttons */}
        <div className="mt-8 w-full space-y-3">
          <motion.button
            data-testid="new-transfer-btn"
            onClick={() => { setCurrentScreen('home'); setTransferData({ amount: '5000', fromCurrency: 'SAR', toCurrency: 'USD', country: 'الولايات المتحدة', waitingPeriod: '5', autoTransfer: true }); }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#C97B6B] text-white rounded-full py-4 font-bold text-base w-full"
          >
            تحويل جديد
          </motion.button>
          <button className="border-2 border-[#C97B6B]/40 text-[#D9968A] rounded-full py-4 w-full font-bold text-base bg-transparent hover:bg-white/5 transition-colors">
            مشاركة الإيصال
          </button>
        </div>
      </div>
    </motion.div>
  );

  // ── Root render ──────────────────────────────────────────────────────────────
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{ fontFamily: "'Tajawal', sans-serif" }}
      className="min-h-screen bg-gray-900 flex items-center justify-center"
    >
      {/* Phone frame: full-screen on mobile, rounded phone shell on desktop */}
      <div className="w-full max-w-md min-h-screen relative bg-[#0B1D3A] flex flex-col overflow-hidden shadow-2xl sm:min-h-0 sm:h-[850px] sm:rounded-[40px]">
        <AnimatePresence mode="wait">
          {currentScreen === 'home'       && HomeScreen}
          {currentScreen === 'details'    && DetailsScreen}
          {currentScreen === 'monitoring' && MonitoringScreen}
          {currentScreen === 'execution'  && ExecutionScreen}
        </AnimatePresence>
      </div>
    </div>
  );
}
