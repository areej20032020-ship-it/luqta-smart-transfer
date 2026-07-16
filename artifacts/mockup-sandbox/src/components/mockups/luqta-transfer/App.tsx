import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ArrowRight, Bell, Star, Zap, Eye, RefreshCw, CheckCircle, Lock, TrendingUp, Coins, Clock, Share2, Home, User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ReferenceDot, ResponsiveContainer
} from 'recharts';

// ── Mock exchange rate data ──────────────────────────────────────────────────
const RATE_DATA = [
  { day: 'اليوم', rate: 0.2664, label: '0.2664' },
  { day: '+1',    rate: 0.2669, label: '0.2669' },
  { day: '+2',    rate: 0.2658, label: '0.2658' },
  { day: '+3',    rate: 0.2681, label: '0.2681' },
  { day: '+4',    rate: 0.2698, label: '0.2698' },
  { day: '+5',    rate: 0.2687, label: '0.2687' },
  { day: '+6',    rate: 0.2679, label: '0.2679' },
];

const STEPS = [
  { id: 'home',       label: 'البداية',    n: 1 },
  { id: 'details',    label: 'التفاصيل',   n: 2 },
  { id: 'monitoring', label: 'المراقبة',   n: 3 },
  { id: 'alert',      label: 'التنبيه',    n: 4 },
  { id: 'execution',  label: 'التنفيذ',    n: 5 },
];

// Custom Tooltip for Recharts
const RateTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-3 py-2 text-right" dir="rtl">
        <p className="text-xs text-gray-400 font-medium mb-0.5">{label}</p>
        <p className="text-sm font-extrabold text-[#0A5C36]">{payload[0].value.toFixed(4)}</p>
      </div>
    );
  }
  return null;
};

export default function App() {
  const [screen, setScreen] = useState<'home'|'details'|'monitoring'|'alert'|'execution'>('home');
  const [executed, setExecuted] = useState(false);

  const currentStep = STEPS.findIndex(s => s.id === screen);

  // ── Step progress bar (shown on screens 2–5) ───────────────────────────────
  const StepBar = () => (
    <div className="flex items-center gap-0 px-4 py-3 bg-white border-b border-gray-100" dir="ltr">
      {STEPS.map((step, i) => {
        const done    = i < currentStep;
        const active  = i === currentStep;
        return (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                done   ? "bg-[#0A5C36] text-white"
                       : active ? "bg-[#0A5C36] text-white ring-4 ring-[#0A5C36]/20"
                                : "bg-gray-100 text-gray-400"
              )}>
                {done ? <CheckCircle className="w-4 h-4" /> : step.n}
              </div>
              <span className={cn("text-[9px] mt-1 font-bold", active ? "text-[#0A5C36]" : done ? "text-[#0A5C36]/60" : "text-gray-300")}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn("flex-1 h-0.5 mb-3 mx-0.5 rounded transition-all", i < currentStep ? "bg-[#0A5C36]" : "bg-gray-100")} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );

  const renderHome = () => (
    <div className="flex flex-col min-h-[100dvh] bg-[#F8FAF9] flex-1">
      {/* Top Nav */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[#0A5C36] flex items-center justify-center text-white font-bold">
            <span className="sr-only">Logo</span>
            <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
          </div>
          <span className="font-bold text-[#1A1A2E] text-lg">بنك الخليج</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full relative">
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full bg-gray-100">
            <User className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-[#0A5C36] text-white px-6 py-10 flex flex-col items-center text-center relative overflow-hidden shrink-0">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <Star className="w-10 h-10 text-[#C9A84C] mb-4 fill-[#C9A84C] relative z-10" />
        <h1 className="text-3xl font-extrabold mb-2 relative z-10">لقطة سمارت ترانسفر</h1>
        <p className="text-[#10B981] font-bold mb-4 text-lg relative z-10">حوّل أموالك في اللحظة المثالية</p>
        <p className="text-white/80 text-sm max-w-xs leading-relaxed relative z-10 font-medium">
          نراقب أسعار الصرف نيابةً عنك ونُنفّذ تحويلك عند الوصول إلى أفضل سعر
        </p>
      </div>

      {/* Content */}
      <div className="px-4 py-8 flex-1 flex flex-col">
        <h2 className="text-[#1A1A2E] font-bold text-xl mb-4">كيف يعمل؟</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x hide-scrollbar -mx-4 px-4">
          <Card className="min-w-[160px] max-w-[160px] snap-center border-gray-100 shadow-sm rounded-2xl">
            <CardContent className="p-4 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-[#0A5C36]">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#1A1A2E]">مراقبة السعر</h3>
              <p className="text-xs text-gray-500 leading-relaxed">نتابع تغيرات سعر الصرف لحظة بلحظة</p>
            </CardContent>
          </Card>
          <Card className="min-w-[160px] max-w-[160px] snap-center border-gray-100 shadow-sm rounded-2xl">
            <CardContent className="p-4 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-[#C9A84C]">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#1A1A2E]">تنبيه ذكي</h3>
              <p className="text-xs text-gray-500 leading-relaxed">نُبلّغك فور توفر سعر أفضل</p>
            </CardContent>
          </Card>
          <Card className="min-w-[160px] max-w-[160px] snap-center border-gray-100 shadow-sm rounded-2xl">
            <CardContent className="p-4 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-[#0A5C36]">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#1A1A2E]">تحويل تلقائي</h3>
              <p className="text-xs text-gray-500 leading-relaxed">ننفّذ التحويل تلقائياً بأفضل سعر</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 mb-6">
          <Button onClick={() => setScreen('details')} className="w-full bg-[#0A5C36] hover:bg-[#08482a] text-white py-7 rounded-2xl text-lg font-bold shadow-lg border border-[#C9A84C]/30 gap-2">
            <Star className="w-5 h-5 text-[#C9A84C] fill-[#C9A84C]" />
            ابدأ تحويلاً ذكياً
          </Button>
        </div>

        <div className="mt-auto pt-6 border-t border-gray-100 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] text-gray-400 font-medium">
          <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3"/> معتمد من البنك المركزي</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Lock className="w-3 h-3"/> تشفير SSL</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> 24/7 دعم</span>
        </div>
      </div>
    </div>
  );

  const renderDetails = () => (
    <div className="flex flex-col min-h-[100dvh] bg-[#F8FAF9] flex-1">
      <header className="flex justify-between items-center px-4 py-4 bg-white shrink-0">
        <h1 className="flex-1 text-center font-extrabold text-[#1A1A2E]">تفاصيل التحويل</h1>
        <button onClick={() => setScreen('home')} className="flex items-center gap-1 text-[#0A5C36] text-sm font-bold">
          رجوع <ArrowRight className="w-4 h-4" />
        </button>
      </header>
      <StepBar />

      <div className="flex-1 p-4 space-y-6 pb-24">
        <section>
          <label className="block text-sm font-bold text-[#1A1A2E] mb-2">مبلغ التحويل</label>
          <div className="relative">
            <input type="text" defaultValue="5,000" className="w-full text-3xl font-extrabold text-right p-4 rounded-xl border border-gray-200 focus:border-[#0A5C36] focus:ring-1 focus:ring-[#0A5C36] outline-none shadow-sm" readOnly />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold bg-gray-50 px-2 py-1 rounded">SAR</span>
          </div>
          <p className="text-xs text-gray-400 mt-2 font-medium">الحد الأدنى: 500 ريال | الحد الأقصى: 50,000 ريال</p>
        </section>

        <section>
          <label className="block text-sm font-bold text-[#1A1A2E] mb-2">عملة الإرسال والاستقبال</label>
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Select defaultValue="SAR">
                <SelectTrigger className="bg-white rounded-xl py-6 border-gray-200 shadow-sm font-bold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent dir="rtl">
                  <SelectItem value="SAR" className="font-bold">SAR ريال سعودي</SelectItem>
                  <SelectItem value="AED" className="font-bold">AED درهم إماراتي</SelectItem>
                  <SelectItem value="KWD" className="font-bold">KWD دينار كويتي</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 border border-gray-200 shadow-sm text-[#0A5C36]">
              <RefreshCw className="w-4 h-4" />
            </div>

            <div className="flex-1">
              <Select defaultValue="USD">
                <SelectTrigger className="bg-white rounded-xl py-6 border-gray-200 shadow-sm font-bold">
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
          <div className="mt-3 inline-flex items-center gap-2 bg-amber-50 text-[#C9A84C] px-3 py-1.5 rounded-lg text-xs font-bold border border-amber-100/50">
            <TrendingUp className="w-3 h-3" />
            السعر الحالي: 1 SAR = 0.2664 USD
          </div>
        </section>

        <section>
          <label className="block text-sm font-bold text-[#1A1A2E] mb-2">الدولة الوجهة</label>
          <Select defaultValue="US">
            <SelectTrigger className="bg-white rounded-xl py-6 border-gray-200 shadow-sm font-bold">
              <SelectValue />
            </SelectTrigger>
            <SelectContent dir="rtl">
              <SelectItem value="US" className="font-bold text-base">🇺🇸 الولايات المتحدة</SelectItem>
              <SelectItem value="GB" className="font-bold text-base">🇬🇧 المملكة المتحدة</SelectItem>
              <SelectItem value="AE" className="font-bold text-base">🇦🇪 الإمارات</SelectItem>
            </SelectContent>
          </Select>
        </section>

        <section>
          <label className="block text-sm font-bold text-[#1A1A2E] mb-2">نافذة الانتظار</label>
          <div className="flex gap-2 bg-gray-100/80 p-1.5 rounded-xl border border-gray-200/50">
            {["3 أيام", "5 أيام", "أسبوع"].map(d => (
              <button key={d} className={cn("flex-1 py-2.5 text-sm font-bold rounded-lg transition-all", d === "5 أيام" ? "bg-white shadow-sm text-[#0A5C36] ring-1 ring-black/5" : "text-gray-500 hover:text-gray-700")}>
                {d}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white p-4 rounded-xl border border-gray-100 flex justify-between items-center shadow-sm">
          <div className="text-right">
            <h4 className="font-bold text-sm text-[#1A1A2E]">تفعيل التحويل التلقائي</h4>
            <p className="text-[11px] text-gray-500 mt-1 font-medium">سينفّذ التحويل تلقائياً عند الوصول لأفضل سعر</p>
          </div>
          <div className="flex items-center shrink-0 ml-2">
            <Switch defaultChecked className="data-[state=checked]:bg-[#10B981]" dir="ltr" />
          </div>
        </section>

        <Card className="bg-[#0A5C36]/5 border border-[#0A5C36]/10 shadow-none mt-6 rounded-2xl">
          <CardContent className="p-4 space-y-3">
            <h4 className="font-bold text-[#0A5C36] text-sm mb-2 border-b border-[#0A5C36]/10 pb-2">ملخص التحويل</h4>
            <div className="flex justify-between text-sm">
              <span className="font-bold text-[#1A1A2E]">5,000 ريال</span>
              <span className="text-gray-600 font-medium">المبلغ المُحوَّل</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-bold text-[#1A1A2E]">~1,332 USD</span>
              <span className="text-gray-600 font-medium">المبلغ المستلم</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-bold text-[#C9A84C]">مجاناً</span>
              <span className="text-gray-600 font-medium">الرسوم</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 max-w-md mx-auto w-full shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
        <Button onClick={() => setScreen('monitoring')} className="w-full bg-[#0A5C36] hover:bg-[#08482a] text-white py-7 rounded-xl text-lg font-bold shadow-lg">
          متابعة — مراقبة السعر
        </Button>
      </div>
    </div>
  );

  const renderMonitoring = () => (
    <div className="flex flex-col min-h-[100dvh] bg-[#F8FAF9] flex-1">
      <header className="flex justify-between items-center px-4 py-4 bg-white shrink-0">
        <h1 className="flex-1 text-center font-extrabold text-[#1A1A2E]">مراقبة سعر الصرف</h1>
        <button onClick={() => setScreen('details')} className="flex items-center gap-1 text-[#0A5C36] text-sm font-bold">
          رجوع <ArrowRight className="w-4 h-4" />
        </button>
      </header>
      <StepBar />

      <div className="p-4 flex-1 space-y-5 pb-28">
        {/* Status Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-100 text-[#0A5C36] px-5 py-2 rounded-full text-sm font-bold shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] relative">
              <div className="absolute inset-0 rounded-full bg-[#10B981] animate-ping-slow"></div>
            </div>
            جارٍ مراقبة السعر...
          </div>
        </div>

        {/* Stat Cards */}
        <div className="flex gap-3">
          <Card className="flex-1 border-gray-100 shadow-sm relative overflow-hidden rounded-2xl">
            <CardContent className="p-4">
              <span className="text-xs text-gray-500 font-medium">السعر الحالي</span>
              <div className="text-2xl font-extrabold text-[#1A1A2E] mt-1 mb-1">0.2664</div>
              <div className="text-xs text-gray-400 mb-2 font-medium">SAR → USD</div>
              <div className="inline-flex text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded">↑ +0.3%</div>
            </CardContent>
          </Card>
          
          <Card className="flex-1 border-[#C9A84C]/30 shadow-sm relative overflow-hidden bg-gradient-to-br from-amber-50/50 to-white rounded-2xl">
            <CardContent className="p-4">
              <span className="text-xs text-gray-500 font-medium">أفضل سعر متوقع</span>
              <div className="text-2xl font-extrabold text-[#C9A84C] mt-1 mb-1">0.2698</div>
              <div className="text-xs text-gray-400 mb-2 font-medium">خلال 5 أيام</div>
              <div className="inline-flex text-[10px] font-bold text-white bg-[#C9A84C] px-2 py-0.5 rounded">الهدف</div>
            </CardContent>
          </Card>
        </div>

        {/* Chart Section — Recharts */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#C9A84C] bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] inline-block"></span>
              الهدف 0.2698
            </div>
            <h3 className="font-bold text-sm text-[#1A1A2E]">تطور السعر خلال الأسبوع</h3>
          </div>
          <div className="w-full h-44 mt-2" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={RATE_DATA} margin={{ top: 10, right: 8, left: -28, bottom: 0 }}>
                <defs>
                  <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#10B981" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 10, fill: '#9CA3AF', fontWeight: 700 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0.2645, 0.2710]}
                  tick={{ fontSize: 9, fill: '#9CA3AF' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => v.toFixed(3)}
                />
                <Tooltip content={<RateTooltip />} cursor={{ stroke: '#0A5C36', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <ReferenceLine
                  y={0.2698}
                  stroke="#C9A84C"
                  strokeDasharray="5 4"
                  strokeWidth={1.5}
                  label={{ value: 'الهدف', position: 'insideTopRight', fill: '#C9A84C', fontSize: 9, fontWeight: 700 }}
                />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  fill="url(#rateGrad)"
                  dot={false}
                  activeDot={{ r: 5, fill: '#0A5C36', stroke: '#fff', strokeWidth: 2 }}
                />
                {/* Peak marker at day +4 */}
                <ReferenceDot
                  x="+4"
                  y={0.2698}
                  r={6}
                  fill="#C9A84C"
                  stroke="#fff"
                  strokeWidth={2}
                  label={{ value: '★', position: 'top', fill: '#C9A84C', fontSize: 10 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Savings Card */}
        <Card className="bg-[#0A5C36] text-white border-none shadow-lg overflow-hidden relative rounded-2xl">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-16 -translate-y-16"></div>
          <CardContent className="p-5 flex items-center justify-between relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-1.5 text-white/90">
                <Coins className="w-4 h-4 text-[#C9A84C]" />
                <span className="text-sm font-bold">توفيرك المتوقع</span>
              </div>
              <div className="text-3xl font-extrabold text-[#C9A84C] mb-1 tracking-tight">+17.00 USD</div>
              <div className="text-[10px] text-white/70 mb-2 font-medium">بالمقارنة مع التحويل بالسعر الحالي</div>
              <div className="inline-block bg-white/10 text-white text-xs px-2 py-1 rounded font-bold border border-white/5">
                = 63.80 ريال سعودي
              </div>
            </div>
            <div className="text-[#C9A84C]/20 shrink-0 absolute left-4 top-1/2 -translate-y-1/2">
              <TrendingUp className="w-20 h-20" strokeWidth={1.5} />
            </div>
          </CardContent>
        </Card>

        {/* Alert Card */}
        <div className="bg-amber-50 border border-[#C9A84C]/20 rounded-xl p-4 flex gap-3 items-start shadow-sm">
          <Bell className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" />
          <p className="text-sm text-[#1A1A2E] leading-relaxed font-medium">
            سيتم إشعارك فور الوصول إلى السعر المستهدف <strong className="text-[#C9A84C] font-extrabold mx-1 bg-white px-1.5 py-0.5 rounded border border-amber-100">0.2698</strong>
          </p>
        </div>
      </div>

      {/* Bottom Button Row */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex gap-3 max-w-md mx-auto w-full shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
        <Button variant="outline" onClick={() => setScreen('details')} className="flex-1 py-7 rounded-xl text-[#0A5C36] border-[#0A5C36]/20 font-bold hover:bg-green-50">
          تعديل التفاصيل
        </Button>
        <Button onClick={() => setScreen('alert')} className="flex-[2] py-7 rounded-xl bg-[#0A5C36] hover:bg-[#08482a] text-white font-bold shadow-lg">
          تنفيذ الآن
        </Button>
      </div>
    </div>
  );

  const renderAlert = () => (
    <div className="flex flex-col min-h-[100dvh] bg-[#F8FAF9] relative overflow-hidden flex-1">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A84C]/10 rounded-full blur-3xl pointer-events-none"></div>
      <header className="flex justify-between items-center px-4 py-4 bg-white relative z-10 shrink-0">
        <h1 className="flex-1 text-center font-extrabold text-[#1A1A2E]">تنبيه ذكي</h1>
      </header>
      <StepBar />

      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10">
        <div className="w-24 h-24 rounded-full bg-amber-50 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(201,168,76,0.3)] animate-bounce relative border border-amber-100">
          <Bell className="w-12 h-12 text-[#C9A84C] fill-[#C9A84C]" />
          <div className="absolute top-0 right-0 w-6 h-6 bg-red-500 rounded-full border-[3px] border-amber-50 flex items-center justify-center shadow-sm">
            <span className="text-white text-[10px] font-bold">1</span>
          </div>
        </div>

        <div className="bg-[#C9A84C] text-white px-5 py-2 rounded-full text-sm font-bold mb-6 shadow-md inline-flex items-center gap-1.5 ring-4 ring-[#C9A84C]/10">
          فرصة تحويل مثالية! ✨
        </div>

        <h2 className="text-3xl font-extrabold text-[#1A1A2E] mb-3 leading-tight">وجدنا سعراً أفضل لتحويلك!</h2>
        <p className="text-[#0A5C36] font-bold mb-8 text-lg bg-green-50 px-4 py-1 rounded-full border border-green-100">الآن متاح سعر أفضل بـ 1.27% من سعر الأمس</p>

        <Card className="w-full border-[3px] border-[#C9A84C]/40 shadow-xl mb-6 relative overflow-hidden rounded-2xl bg-white">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#C9A84C]/10 to-transparent rounded-bl-full"></div>
          <CardContent className="p-7">
            <h3 className="text-sm font-bold text-gray-500 mb-2">السعر الحالي المتاح</h3>
            <div className="text-6xl font-extrabold text-[#C9A84C] mb-2 tracking-tight">0.2698</div>
            <div className="text-sm text-gray-400 font-bold mb-6">SAR → USD</div>
            
            <div className="h-px bg-gray-100 w-full mb-5"></div>
            
            <div className="flex justify-between items-center text-sm">
              <div className="text-gray-500 font-medium">السعر الأصلي <span className="font-bold text-[#1A1A2E] ml-1">0.2664</span></div>
              <div className="text-[#10B981] font-bold bg-[#10B981]/10 px-2.5 py-1 rounded-md flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> التحسن +1.27%
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="w-full bg-[#0A5C36] rounded-2xl p-6 text-white mb-8 shadow-lg relative overflow-hidden border border-[#0A5C36]/80">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          <div className="text-sm font-bold text-white/90 mb-1">ستوفر بهذا التحويل</div>
          <div className="text-4xl font-extrabold text-[#C9A84C] mb-2 tracking-tight">+17.00 USD</div>
          <div className="text-xs text-white/70 font-medium">ما يعادل 63.80 ريال سعودي</div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-red-600 font-bold mb-8 bg-red-50 px-5 py-2.5 rounded-full border border-red-100 shadow-sm">
          <Clock className="w-4 h-4" />
          تنتهي صلاحية هذا السعر خلال: 00:47:23
        </div>

        <div className="w-full space-y-4">
          <Button onClick={() => setScreen('execution')} className="w-full bg-[#0A5C36] hover:bg-[#08482a] text-white py-7 rounded-xl text-xl font-bold shadow-xl border border-[#C9A84C]/30 relative overflow-hidden group">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            نفّذ التحويل الآن
          </Button>
          <button className="text-sm text-gray-400 font-medium underline underline-offset-4 hover:text-[#1A1A2E] transition-colors">
            تجاهل وانتظر سعراً أفضل
          </button>
        </div>
      </div>
    </div>
  );

  const renderExecution = () => {
    if (executed) {
      return (
        <div className="flex flex-col min-h-[100dvh] bg-[#F8FAF9] items-center justify-center p-6 text-center relative overflow-hidden flex-1">
          <div className="absolute top-[20%] left-[20%] text-[#C9A84C] text-2xl animate-[float-up_3s_ease-in-out_infinite]">✨</div>
          <div className="absolute top-[30%] right-[20%] text-[#10B981] text-xl animate-[float-up_2s_ease-in-out_infinite_0.5s]">★</div>
          <div className="absolute top-[60%] left-[15%] text-[#C9A84C] text-lg animate-[float-up_2.5s_ease-in-out_infinite_1s]">✨</div>
          <div className="absolute top-[50%] right-[15%] text-[#10B981] text-lg animate-[float-up_3.5s_ease-in-out_infinite_1.5s]">★</div>
          
          <div className="w-28 h-28 bg-[#10B981] rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(16,185,129,0.5)] animate-[scale-in_0.5s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards] border-4 border-green-50">
            <CheckCircle className="w-14 h-14 text-white" strokeWidth={3} />
          </div>
          
          <h2 className="text-3xl font-extrabold text-[#1A1A2E] mb-3 animate-[scale-in_0.6s_ease-out_forwards]">تمّ التحويل بنجاح! 🎉</h2>
          <p className="text-[#0A5C36] font-bold mb-10 text-lg animate-[scale-in_0.7s_ease-out_forwards]">تم تنفيذ تحويلك بأفضل سعر صرف متاح</p>

          <Card className="w-full bg-white shadow-xl border border-gray-100 mb-10 text-right animate-[scale-in_0.8s_ease-out_forwards] overflow-hidden rounded-2xl">
            <div className="h-1.5 bg-[#10B981] w-full"></div>
            <CardContent className="p-6 space-y-4">
              <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-3">
                <span className="text-gray-500 font-medium">رقم العملية</span>
                <span className="font-mono font-bold text-[#1A1A2E] bg-gray-50 px-2 py-0.5 rounded">TRF-2024-087432</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-3">
                <span className="text-gray-500 font-medium">المبلغ المُحوَّل</span>
                <span className="font-bold text-[#1A1A2E] tracking-tight" dir="ltr">5,000 SAR &rarr; 1,349 USD</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-3">
                <span className="text-gray-500 font-medium">سعر الصرف</span>
                <span className="font-bold text-[#1A1A2E]">0.2698</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-4">
                <span className="text-gray-500 font-medium">التاريخ والوقت</span>
                <span className="text-[#1A1A2E] font-medium">اليوم، 09:47 صباحاً</span>
              </div>
              <div className="flex justify-between items-center text-sm bg-amber-50 p-3.5 rounded-xl border border-[#C9A84C]/20 mt-2">
                <span className="font-extrabold text-[#0A5C36] flex items-center gap-1.5"><Coins className="w-4 h-4 text-[#C9A84C]"/> وفّرت 17.00 USD</span>
                <span className="text-[10px] text-[#0A5C36] font-bold opacity-80">مقارنةً بالسعر العادي</span>
              </div>
            </CardContent>
          </Card>

          <div className="w-full space-y-3 animate-[scale-in_0.9s_ease-out_forwards]">
            <Button onClick={() => { setScreen('home'); setExecuted(false); }} className="w-full py-7 rounded-xl bg-[#0A5C36] hover:bg-[#08482a] text-white font-bold shadow-lg gap-2 text-lg border border-[#C9A84C]/20">
              <Home className="w-5 h-5" />
              العودة للرئيسية
            </Button>
            <Button variant="outline" className="w-full py-7 rounded-xl text-[#0A5C36] border-gray-200 font-bold bg-white gap-2 hover:bg-gray-50 shadow-sm text-base">
              <Share2 className="w-5 h-5" />
              مشاركة الإيصال
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col min-h-[100dvh] bg-[#F8FAF9] flex-1">
        <header className="flex justify-between items-center px-4 py-4 bg-white shrink-0">
          <h1 className="flex-1 text-center font-extrabold text-[#1A1A2E]">تنفيذ التحويل</h1>
          <button onClick={() => setScreen('alert')} className="flex items-center gap-1 text-[#0A5C36] text-sm font-bold">
            رجوع <ArrowRight className="w-4 h-4" />
          </button>
        </header>
        <StepBar />

        <div className="p-4 flex-1 space-y-6 pb-28">
          <Card className="bg-[#0A5C36] text-white border-none shadow-xl overflow-hidden relative rounded-2xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full translate-x-16 -translate-y-16"></div>
            <CardHeader className="pb-4 border-b border-white/10 relative z-10 pt-6">
              <CardTitle className="text-lg font-extrabold text-center">ملخص التحويل النهائي</CardTitle>
            </CardHeader>
            <CardContent className="pt-5 space-y-5 relative z-10 pb-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/80 font-medium">المبلغ المُرسَل</span>
                <span className="font-bold text-lg">5,000 ريال سعودي</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/80 font-medium">المبلغ المستلم</span>
                <span className="font-extrabold text-[#C9A84C] text-2xl tracking-tight">1,349 USD</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/80 font-medium">سعر الصرف المُطبَّق</span>
                <span className="font-bold bg-white/10 px-2 py-1 rounded border border-white/5">0.2698 <span className="text-[#C9A84C] text-xs mr-1">(أفضل سعر)</span></span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/80 font-medium">الرسوم</span>
                <span className="font-bold text-[#C9A84C] bg-[#C9A84C]/10 px-2 py-1 rounded">مجاناً</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/80 font-medium">المستفيد</span>
                <span className="font-mono text-sm tracking-tight font-bold" dir="ltr">JOHN SMITH - Chase Bank</span>
              </div>
              
              <div className="h-px bg-white/10 my-2"></div>
              
              <div className="flex justify-between items-center text-sm bg-white/5 p-4 rounded-xl border border-white/10">
                <span className="font-bold text-white">التوفير المحقق</span>
                <span className="font-extrabold text-[#10B981] text-xl">+17.00 USD</span>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
            <Lock className="w-4 h-4 text-[#0A5C36]" />
            تحويل آمن ومشفر بتقنية AES-256
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 max-w-md mx-auto w-full shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] z-20">
          <Button onClick={() => setExecuted(true)} className="w-full py-7 rounded-xl bg-[#0A5C36] hover:bg-[#08482a] text-white font-bold shadow-xl border border-[#C9A84C]/30 relative overflow-hidden group text-lg">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            تأكيد وتنفيذ التحويل
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-[100dvh] w-full bg-gray-100 flex items-center justify-center">
      <div dir="rtl" lang="ar" className="w-full max-w-md bg-[#F8FAF9] min-h-[100dvh] relative overflow-x-hidden shadow-2xl flex flex-col font-sans antialiased text-right" style={{ fontFamily: "'Noto Sans Arabic', sans-serif" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;700;800;900&display=swap');
          
          @keyframes ping-slow {
            0% { transform: scale(1); opacity: 1; }
            75%, 100% { transform: scale(2.5); opacity: 0; }
          }
          
          @keyframes scale-in {
            0% { transform: scale(0); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }

          @keyframes float-up {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(-30px); opacity: 0; }
          }
          
          @keyframes shimmer {
            100% { transform: translateX(100%); }
          }
          
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
        
        {screen === 'home' && renderHome()}
        {screen === 'details' && renderDetails()}
        {screen === 'monitoring' && renderMonitoring()}
        {screen === 'alert' && renderAlert()}
        {screen === 'execution' && renderExecution()}
      </div>
    </div>
  );
}
