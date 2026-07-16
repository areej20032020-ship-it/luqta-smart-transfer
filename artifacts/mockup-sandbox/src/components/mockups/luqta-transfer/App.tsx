import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine
} from 'recharts';
import {
  Bell, CheckCircle, Sparkles, ArrowRight, Zap, Eye, RefreshCw,
  TrendingUp, Star, Shield, Clock
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Screen = 'home' | 'details' | 'monitoring' | 'execution';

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
const BEST_RATE = 3.78;

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.25 } },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-2xl shadow-lg border border-gray-100 text-right" dir="rtl">
        <div className="text-xs text-gray-500 mb-1">{label}</div>
        <div className="text-[#114B3A] font-bold text-lg">{payload[0].value}</div>
      </div>
    );
  }
  return null;
};

const StepIndicator = ({ currentScreen }: { currentScreen: Screen }) => {
  const steps = [
    { id: 'details', label: 'التفاصيل', index: 1 },
    { id: 'monitoring', label: 'المراقبة', index: 2 },
    { id: 'execution', label: 'التنفيذ', index: 3 },
  ];
  
  let currentIndex = 1;
  if (currentScreen === 'monitoring') currentIndex = 2;
  if (currentScreen === 'execution') currentIndex = 3;

  return (
    <div className="px-8 py-5 bg-white border-b border-gray-50 flex justify-center">
      <div className="flex justify-between items-center relative z-10 w-full max-w-[260px]">
        <div className="absolute top-4 left-2 right-2 h-[2px] bg-gray-200 -z-10 overflow-hidden">
           <div 
             className="h-full bg-[#114B3A] transition-all duration-500 absolute right-0 top-0 bottom-0" 
             style={{ width: currentIndex === 1 ? '0%' : currentIndex === 2 ? '50%' : '100%' }} 
           />
        </div>
        
        {steps.map(step => {
          const isActive = currentIndex === step.index;
          const isDone = currentIndex > step.index;
          return (
            <div key={step.id} className="flex flex-col items-center">
               <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-sm transition-colors border-2 ${isActive ? 'bg-[#114B3A] text-white border-[#114B3A]' : isDone ? 'bg-[#D4AF37] text-white border-[#D4AF37]' : 'bg-white text-gray-400 border-gray-200'}`}>
                 {step.index}
               </div>
               <div className={`text-[11px] mt-2 font-bold ${isActive ? 'text-[#114B3A]' : isDone ? 'text-[#D4AF37]' : 'text-gray-400'}`}>
                 {step.label}
               </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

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

  const amountNum = parseFloat(transferData.amount.replace(/,/g, '') || '0');
  const expectedSavings = ((BEST_RATE - CURRENT_RATE) * amountNum).toFixed(2);

  useEffect(() => {
    if (currentScreen === 'monitoring') {
      const timer = setTimeout(() => setShowAlert(true), 4000);
      return () => clearTimeout(timer);
    } else {
      setShowAlert(false);
    }
  }, [currentScreen]);

  return (
    <div dir="rtl" lang="ar" style={{ fontFamily: "'Tajawal', sans-serif" }} className="min-h-screen bg-black/5 flex items-center justify-center">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap');
      `}</style>
      <div className="w-full max-w-md h-[100dvh] bg-[#F8F9FA] relative shadow-2xl mx-auto overflow-hidden flex flex-col sm:h-[850px] sm:rounded-[40px] sm:border-8 sm:border-gray-900">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <motion.div key="home" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="flex-1 overflow-y-auto pb-6 flex flex-col custom-scrollbar">
              <header className="sticky top-0 bg-white/80 backdrop-blur-md shadow-sm z-20 px-4 py-3 flex justify-between items-center">
                 <div className="flex-1" />
                 <div className="flex items-center gap-2">
                   <span className="font-bold text-[#114B3A] text-lg">بنك الخليج</span>
                   <div className="w-8 h-8 bg-[#114B3A] rounded flex items-center justify-center text-white font-bold text-sm">
                     ل
                   </div>
                 </div>
              </header>
              
              <div className="bg-[#114B3A] rounded-3xl mx-4 mt-4 p-8 text-center flex flex-col items-center shadow-lg relative overflow-hidden">
                <Sparkles className="text-[#D4AF37] w-12 h-12 mb-4" />
                <h1 className="text-3xl font-bold text-white">لقطة للتحويل الذكي</h1>
                <h2 className="text-[#D4AF37] font-medium mt-2">حوّل في اللحظة المثالية</h2>
                <p className="text-white/80 text-sm mt-4 leading-relaxed">نراقب أسعار الصرف لحظة بلحظة ونُنفّذ تحويلك تلقائياً عند الوصول إلى أفضل سعر ممكن، مما يوفر عليك المال والوقت.</p>
                
                <div className="h-px w-full bg-[#D4AF37]/30 my-6" />
                
                <div className="flex justify-around w-full">
                  <div className="text-center">
                    <div className="text-[#D4AF37] font-bold text-xl">٣ ملايين+</div>
                    <div className="text-white/60 text-xs mt-1">عميل يثق بنا</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#D4AF37] font-bold text-xl">٩٩.٩٪</div>
                    <div className="text-white/60 text-xs mt-1">دقة في التنبيهات</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#D4AF37] font-bold text-xl">مجاناً</div>
                    <div className="text-white/60 text-xs mt-1">بدون رسوم</div>
                  </div>
                </div>
              </div>
              
              <div className="mx-4 mt-8 flex-1">
                <h3 className="text-lg font-bold text-[#114B3A] mb-4 px-2">لماذا لقطة؟</h3>
                <div className="space-y-3">
                  <div className="bg-white rounded-2xl shadow-sm p-4 flex items-start gap-3 border border-gray-100">
                    <div className="bg-[#E8F5F1] p-2 rounded-full shrink-0">
                      <Eye className="w-5 h-5 text-[#114B3A]" />
                    </div>
                    <div>
                      <div className="font-bold text-[#114B3A] text-sm mb-1">مراقبة ذكية</div>
                      <div className="text-gray-500 text-xs font-medium">نتابع سعر الصرف على مدار الساعة</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl shadow-sm p-4 flex items-start gap-3 border border-gray-100">
                    <div className="bg-[#FEF9E7] p-2 rounded-full shrink-0">
                      <Bell className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <div className="font-bold text-[#114B3A] text-sm mb-1">تنبيهات فورية</div>
                      <div className="text-gray-500 text-xs font-medium">نُبلّغك فور توفر سعر أفضل</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl shadow-sm p-4 flex items-start gap-3 border border-gray-100">
                    <div className="bg-[#E8F5F1] p-2 rounded-full shrink-0">
                      <Zap className="w-5 h-5 text-[#114B3A]" />
                    </div>
                    <div>
                      <div className="font-bold text-[#114B3A] text-sm mb-1">تحويل تلقائي</div>
                      <div className="text-gray-500 text-xs font-medium">ننفّذ التحويل تلقائياً بأفضل سعر</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mx-4 mt-8 mb-6">
                <motion.button 
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentScreen('details')}
                  data-testid="start-transfer-btn"
                  className="w-full bg-[#114B3A] text-white rounded-full py-5 text-lg font-bold flex items-center justify-center gap-2 shadow-xl"
                >
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  ابدأ التحويل الذكي
                </motion.button>
              </div>
              
              <div className="mx-4 mt-2 mb-4 flex gap-4 justify-center text-xs text-gray-400 font-medium">
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4" /> مرخص من ساما
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> دعم ٢٤/٧
                </div>
              </div>
            </motion.div>
          )}

          {currentScreen === 'details' && (
            <motion.div key="details" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col relative h-full">
              <header className="bg-white flex items-center py-4 px-4 border-b border-gray-100 z-10 shrink-0">
                <div className="w-16 text-right">
                  <button onClick={() => setCurrentScreen('home')} data-testid="back-to-home-btn" className="flex items-center gap-1 text-gray-500 hover:text-[#114B3A] text-sm font-bold transition-colors">
                    <ArrowRight className="w-4 h-4" /> رجوع
                  </button>
                </div>
                <div className="flex-1 text-center font-bold text-[#114B3A] text-lg">
                  تفاصيل التحويل
                </div>
                <div className="w-16 text-left text-gray-400 text-sm font-bold">١/٣</div>
              </header>
              
              <StepIndicator currentScreen={currentScreen} />
              
              <div className="flex-1 overflow-y-auto px-4 mt-5 space-y-5 pb-32 custom-scrollbar">
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50">
                  <div className="text-sm font-bold text-gray-500 mb-3">مبلغ التحويل</div>
                  <input 
                    type="text"
                    data-testid="transfer-amount-input"
                    value={transferData.amount}
                    onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                    className="w-full text-4xl font-bold text-right text-[#114B3A] border-none outline-none bg-transparent placeholder-gray-200"
                    placeholder="0"
                  />
                  <div className="mt-3 flex">
                    <div className="bg-[#F8F9FA] text-gray-500 text-xs font-bold px-3 py-1.5 rounded-full border border-gray-100">ريال سعودي</div>
                  </div>
                </div>
                
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50">
                  <div className="text-sm font-bold text-gray-500 mb-3">من / إلى</div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <Select value={transferData.fromCurrency} onValueChange={(v) => setTransferData({...transferData, fromCurrency: v})}>
                        <SelectTrigger data-testid="from-currency-select" className="bg-[#F8F9FA] border-0 rounded-2xl h-14 font-bold text-[#114B3A] px-4 w-full shadow-none focus:ring-1 focus:ring-[#114B3A]/30">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent dir="rtl">
                          <SelectItem value="SAR" className="font-bold">SAR ريال سعودي</SelectItem>
                          <SelectItem value="AED" className="font-bold">AED درهم إماراتي</SelectItem>
                          <SelectItem value="KWD" className="font-bold">KWD دينار كويتي</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <button className="bg-[#E8F5F1] text-[#114B3A] rounded-full p-3 shrink-0 hover:bg-[#114B3A]/10 transition-colors">
                      <RefreshCw className="w-5 h-5" />
                    </button>
                    <div className="flex-1">
                      <Select value={transferData.toCurrency} onValueChange={(v) => setTransferData({...transferData, toCurrency: v})}>
                        <SelectTrigger data-testid="to-currency-select" className="bg-[#F8F9FA] border-0 rounded-2xl h-14 font-bold text-[#114B3A] px-4 w-full shadow-none focus:ring-1 focus:ring-[#114B3A]/30">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent dir="rtl">
                          <SelectItem value="USD" className="font-bold">USD دولار أمريكي</SelectItem>
                          <SelectItem value="EUR" className="font-bold">EUR يورو</SelectItem>
                          <SelectItem value="GBP" className="font-bold">GBP جنيه إسترليني</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="mt-4 flex">
                    <div className="bg-[#FEF9E7] text-[#D4AF37] px-3 py-1.5 rounded-lg text-xs font-bold border border-[#D4AF37]/20">١ ريال = ٠.٢٧ دولار</div>
                  </div>
                </div>
                
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50">
                  <div className="text-sm font-bold text-gray-500 mb-3">الدولة المستقبِلة</div>
                  <Select value={transferData.country} onValueChange={(v) => setTransferData({...transferData, country: v})}>
                     <SelectTrigger data-testid="country-select" className="bg-[#F8F9FA] border-0 rounded-2xl h-14 font-bold text-[#114B3A] px-4 shadow-none focus:ring-1 focus:ring-[#114B3A]/30">
                       <SelectValue />
                     </SelectTrigger>
                     <SelectContent dir="rtl">
                       <SelectItem value="الولايات المتحدة" className="font-bold">الولايات المتحدة</SelectItem>
                       <SelectItem value="بريطانيا" className="font-bold">بريطانيا</SelectItem>
                       <SelectItem value="ألمانيا" className="font-bold">ألمانيا</SelectItem>
                       <SelectItem value="كندا" className="font-bold">كندا</SelectItem>
                     </SelectContent>
                   </Select>
                </div>
                
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50">
                  <div className="text-sm font-bold text-gray-500 mb-3">مدة الانتظار</div>
                  <Select value={transferData.waitingPeriod} onValueChange={(v) => setTransferData({...transferData, waitingPeriod: v})}>
                     <SelectTrigger data-testid="waiting-period-select" className="bg-[#F8F9FA] border-0 rounded-2xl h-14 font-bold text-[#114B3A] px-4 shadow-none focus:ring-1 focus:ring-[#114B3A]/30">
                       <SelectValue />
                     </SelectTrigger>
                     <SelectContent dir="rtl">
                       <SelectItem value="3" className="font-bold">3 أيام</SelectItem>
                       <SelectItem value="5" className="font-bold">5 أيام</SelectItem>
                       <SelectItem value="7" className="font-bold">أسبوع واحد</SelectItem>
                     </SelectContent>
                   </Select>
                </div>
                
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#114B3A]">التحويل التلقائي</div>
                    <div className="text-xs text-gray-400 mt-1 font-medium">ننفّذ التحويل عند أفضل سعر</div>
                  </div>
                  <Switch 
                    checked={transferData.autoTransfer}
                    onCheckedChange={(v) => setTransferData({...transferData, autoTransfer: v})}
                    data-testid="auto-transfer-toggle"
                    dir="ltr"
                    className="data-[state=checked]:bg-[#114B3A]"
                  />
                </div>
                
                <div className="bg-[#E8F5F1] rounded-3xl p-5 border border-[#114B3A]/10">
                   <div className="flex items-center gap-2 mb-4">
                     <TrendingUp className="w-5 h-5 text-[#114B3A]" />
                     <div className="font-bold text-[#114B3A]">ملخص سريع</div>
                   </div>
                   <div className="space-y-3">
                     <div className="flex justify-between items-center">
                       <span className="text-gray-500 text-sm font-medium">المبلغ</span>
                       <span className="font-bold text-[#114B3A] text-sm">٥٬٠٠٠ ريال</span>
                     </div>
                     <div className="flex justify-between items-center">
                       <span className="text-gray-500 text-sm font-medium">المستلم تقريباً</span>
                       <span className="font-bold text-[#114B3A] text-sm">~١٬٣٤٩ دولار</span>
                     </div>
                     <div className="flex justify-between items-center">
                       <span className="text-gray-500 text-sm font-medium">الرسوم</span>
                       <span className="font-bold text-[#D4AF37] text-sm bg-[#FEF9E7] px-2 py-0.5 rounded border border-[#D4AF37]/20">مجاناً</span>
                     </div>
                   </div>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-100 p-4 z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
                <motion.button 
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentScreen('monitoring')}
                  data-testid="monitor-rate-btn"
                  className="w-full bg-[#114B3A] text-white rounded-full py-5 text-lg font-bold flex items-center justify-center gap-2 shadow-xl"
                >
                  بدء المراقبة
                  <Eye className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {currentScreen === 'monitoring' && (
            <motion.div key="monitoring" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col h-full relative">
              <header className="bg-white flex items-center py-4 px-4 border-b border-gray-100 z-10 shrink-0">
                <div className="w-16 text-right">
                  <button onClick={() => setCurrentScreen('details')} data-testid="back-to-details-btn" className="flex items-center gap-1 text-gray-500 hover:text-[#114B3A] text-sm font-bold transition-colors">
                    <ArrowRight className="w-4 h-4" /> رجوع
                  </button>
                </div>
                <div className="flex-1 text-center font-bold text-[#114B3A] text-lg">
                  مراقبة السعر
                </div>
                <div className="w-16 text-left text-gray-400 text-sm font-bold">٢/٣</div>
              </header>
              
              <StepIndicator currentScreen={currentScreen} />
              
              <div className="flex-1 overflow-y-auto pb-24 custom-scrollbar">
                <div className="flex justify-center mt-6">
                   <div className="bg-[#E8F5F1] rounded-full px-5 py-2.5 inline-flex items-center gap-2 shadow-sm border border-[#114B3A]/10">
                     <div className="w-2.5 h-2.5 bg-[#114B3A] rounded-full animate-pulse" />
                     <span className="text-[#114B3A] text-sm font-bold">جارٍ مراقبة السعر...</span>
                   </div>
                </div>
                
                <div className="flex gap-3 mt-6 px-4">
                  <div className="bg-[#FEF9E7] rounded-3xl p-5 flex-1 shadow-sm border border-[#D4AF37]/30" data-testid="best-rate-display">
                     <div className="flex items-center gap-1.5 mb-2">
                       <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                       <span className="text-xs text-gray-500 font-bold">أفضل سعر متوقع</span>
                     </div>
                     <div className="text-3xl font-bold text-[#D4AF37]">٣.٧٨</div>
                  </div>
                  
                  <div className="bg-white rounded-3xl p-5 flex-1 shadow-sm border border-gray-100" data-testid="current-rate-display">
                     <div className="flex items-center gap-1.5 mb-2">
                       <TrendingUp className="w-4 h-4 text-[#114B3A]" />
                       <span className="text-xs text-gray-500 font-bold">السعر الحالي</span>
                     </div>
                     <div className="text-3xl font-bold text-[#114B3A]">٣.٦٥</div>
                  </div>
                </div>
                
                <div className="bg-white rounded-3xl shadow-sm mx-4 mt-4 p-5 border border-gray-100" data-testid="exchange-rate-chart">
                   <div className="flex justify-between items-center mb-6">
                     <div className="text-sm font-bold text-[#114B3A]">سعر الصرف — آخر ٧ أيام</div>
                     <div className="text-[10px] text-gray-500 font-bold bg-gray-50 px-2 py-1 rounded">SAR/USD</div>
                   </div>
                   <div className="w-full h-[180px]" dir="ltr">
                     <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={CHART_DATA} margin={{ top: 10, right: 0, left: -30, bottom: 0 }}>
                         <defs>
                           <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.25} />
                             <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                           </linearGradient>
                         </defs>
                         <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 9, fontWeight: 700 }} />
                         <YAxis domain={[3.60, 3.82]} axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 9 }} />
                         <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                         <Tooltip content={<CustomTooltip />} />
                         <ReferenceLine y={3.65} stroke="#114B3A" strokeDasharray="4 3" label={{ position: 'insideTopLeft', value: 'الحالي', fill: '#114B3A', fontSize: 10, fontWeight: 'bold' }} />
                         <Area type="monotone" dataKey="rate" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorRate)" activeDot={{ r: 6, fill: '#114B3A', stroke: '#fff', strokeWidth: 2 }} />
                       </AreaChart>
                     </ResponsiveContainer>
                   </div>
                </div>
                
                <div className="bg-[#FEF9E7] border border-[#D4AF37]/30 rounded-3xl mx-4 mt-4 p-5 flex items-center justify-between shadow-sm" data-testid="expected-savings-display">
                   <div>
                     <div className="text-[#114B3A] font-bold text-sm">التوفير المتوقع</div>
                     <div className="text-xs text-gray-500 mt-1 font-medium">بمقارنة أفضل سعر بالحالي</div>
                   </div>
                   <div className="text-2xl font-bold text-[#D4AF37]">{expectedSavings} ريال</div>
                </div>
                
                <div className="mx-4 mt-6 mb-8">
                  <motion.button 
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    onClick={() => setShowAlert(true)}
                    data-testid="view-alert-btn"
                    className="w-full border-2 border-[#114B3A] text-[#114B3A] bg-transparent hover:bg-[#114B3A]/5 rounded-full py-4 text-sm font-bold flex items-center justify-center transition-colors"
                  >
                    عرض التنبيه الذكي
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {currentScreen === 'execution' && (
            <motion.div key="execution" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="flex-1 flex flex-col items-center justify-center px-6">
              <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2, bounce: 0.5 }}
                className="w-24 h-24 bg-[#114B3A] rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(17,75,58,0.3)] border-4 border-[#E8F5F1]"
              >
                <CheckCircle className="w-12 h-12 text-white" strokeWidth={2.5} />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-[#114B3A] text-center" data-testid="success-title">
                تم التحويل بنجاح! 🎉
              </h2>
              <p className="text-gray-500 text-sm text-center mt-2 font-medium">
                تم تنفيذ تحويلك بأفضل سعر صرف متاح
              </p>
              
              <div className="bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] w-full mt-8 overflow-hidden border border-gray-100">
                <div className="h-1 bg-[#114B3A] w-full" />
                <div className="p-6">
                  <h3 className="text-sm font-bold text-gray-400 mb-5">ملخص العملية</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between border-b border-gray-50 pb-3 text-sm">
                      <span className="text-gray-500 font-medium">المبلغ المُحوَّل</span>
                      <span className="font-bold text-[#114B3A]">٥٬٠٠٠ ريال سعودي</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-50 pb-3 text-sm">
                      <span className="text-gray-500 font-medium">سعر الصرف المُطبَّق</span>
                      <span className="font-bold text-[#114B3A]">٣.٦٥</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-50 pb-3 text-sm">
                      <span className="text-gray-500 font-medium">المبلغ المستلم</span>
                      <span className="font-bold text-[#114B3A]">١٬٣٢٥ دولار</span>
                    </div>
                  </div>
                  
                  <div className="bg-[#FEF9E7] rounded-2xl px-5 py-4 mt-5 flex justify-between items-center border border-[#D4AF37]/20">
                    <span className="text-sm text-[#114B3A] font-bold">💰 المبلغ الموفر</span>
                    <span className="font-bold text-[#D4AF37] text-lg" data-testid="execution-savings-display">
                      {expectedSavings} ريال
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="bg-[#E8F5F1] rounded-2xl p-4 mt-5 w-full text-center border border-[#114B3A]/10">
                <div className="text-xs text-gray-500 font-bold">رقم العملية: TRF-٢٠٢٤-٠٨٧٤٣٢</div>
                <div className="text-xs text-gray-500 font-bold mt-1.5">الوقت: اليوم، ٩:٤٧ صباحاً</div>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setCurrentScreen('home');
                  setTransferData({ ...transferData, amount: '5000' });
                }}
                data-testid="new-transfer-btn"
                className="w-full bg-[#114B3A] text-white rounded-full py-5 text-lg font-bold shadow-xl mt-8"
              >
                تحويل جديد
              </motion.button>
              
              <button className="w-full border-2 border-[#114B3A] text-[#114B3A] bg-transparent hover:bg-[#114B3A]/5 rounded-full py-4 text-sm font-bold shadow-sm mt-4 transition-colors">
                مشاركة الإيصال
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showAlert && currentScreen === 'monitoring' && (
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end justify-center"
            >
              <motion.div 
                 initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                 className="bg-white w-full h-[90%] rounded-t-3xl p-8 flex flex-col items-center shadow-2xl relative"
              >
                 <div className="w-16 h-1.5 bg-gray-200 rounded-full mb-8 absolute top-4" />
                 
                 <div className="bg-[#FEF9E7] rounded-full p-5 mb-5 border border-[#D4AF37]/30 shadow-inner animate-bounce mt-4">
                   <Bell className="w-12 h-12 text-[#114B3A]" />
                 </div>
                 
                 <div className="bg-[#D4AF37] text-white px-5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 mb-5 shadow-lg shadow-[#D4AF37]/20">
                   <Sparkles className="w-4 h-4" />
                   فرصة ذهبية!
                 </div>
                 
                 <h3 className="text-2xl font-bold text-center text-[#114B3A] mb-5 leading-tight" data-testid="alert-title">
                   تم العثور على فرصة تحويل أفضل!
                 </h3>
                 
                 <div className="bg-[#F8F9FA] rounded-3xl p-6 w-full space-y-4 mb-6 border border-gray-100 shadow-inner">
                   <div className="flex justify-between items-center">
                     <span className="text-sm text-gray-500 font-bold">السعر السابق:</span>
                     <span className="text-gray-400 line-through text-xl font-bold">٣.٧٨</span>
                   </div>
                   <div className="h-px bg-gray-200 w-full" />
                   <div className="flex justify-between items-center">
                     <span className="text-sm text-[#114B3A] font-bold">السعر الآن:</span>
                     <span className="text-[#114B3A] font-bold text-3xl">٣.٦٥</span>
                   </div>
                 </div>
                 
                 <div className="text-center w-full mb-auto mt-2">
                   <div className="text-gray-500 text-sm font-bold mb-1">المبلغ الموفر</div>
                   <div className="text-4xl font-extrabold text-[#D4AF37]" data-testid="alert-savings-amount">
                     وفّرت {expectedSavings} ريال
                   </div>
                 </div>
                 
                 <div className="w-full mt-6">
                   <motion.button 
                     whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                     onClick={() => setCurrentScreen('execution')}
                     data-testid="proceed-to-execution-btn"
                     className="w-full bg-[#114B3A] text-white rounded-full py-5 text-lg font-bold shadow-xl mb-4"
                   >
                     متابعة التحويل
                   </motion.button>
                   
                   <button 
                     onClick={() => setShowAlert(false)}
                     data-testid="back-to-monitoring-btn"
                     className="w-full text-gray-400 text-sm font-bold py-3 hover:text-gray-600 transition-colors"
                   >
                     العودة للمراقبة
                   </button>
                 </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
