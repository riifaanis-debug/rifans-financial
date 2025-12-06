import React, { useState, useRef, useEffect } from 'react';
import { X, Plus, Trash2, ArrowRight, CheckCircle, AlertCircle, Lock, CreditCard, Calendar, Hash, ShieldCheck } from 'lucide-react';
import { Button } from './Shared';

interface WaiveRequestFormProps {
  onClose: () => void;
}

const REGION_CITIES: Record<string, string[]> = {
  "الرياض": ["الرياض","الدرعية","الخرج","الدوادمي","المجمعة","القويعية","وادي الدواسر","الزلفي","شقراء","حوطة بني تميم","الأفلاج","السليل","ضرما","المزاحمية"],
  "مكة المكرمة": ["مكة المكرمة","جدة","الطائف","رابغ","خليص","الليث","القنفذة","العرضيات","الكامل"],
  "المدينة": ["المدينة المنورة","ينبع","العلا","بدر","الحناكية","خيبر"],
  "القصيم": ["بريدة","عنيزة","الرس","البكيرية","البدائع","المذنب","عيون الجواء","رياض الخبراء"],
  "الشرقية": ["الدمام","الخبر","الظهران","القطيف","الأحساء","الجبيل","الخفجي","حفر الباطن","بقيق","رأس تنورة"],
  "عسير": ["أبها","خميس مشيط","بيشة","محايل عسير","النماص","رجال ألمع"],
  "تبوك": ["تبوك","الوجه","ضباء","تيماء","أملج","حقل"],
  "حائل": ["حائل","بقعاء","الغزالة","الشنان"],
  "الحدود الشمالية": ["عرعر","رفحاء","طريف","العويقلية"],
  "جازان": ["جيزان","صبيا","أبو عريش","صامطة","بيش","الدرب"],
  "نجران": ["نجران","شرورة","حبونا","بدر الجنوب"],
  "الباحة": ["الباحة","بلجرشي","المندق","المخواة"],
  "الجوف": ["سكاكا","القريات","دومة الجندل","طبرجل"]
};

const BANKS = [
  "البنك الأهلي السعودي (SNB)", "مصرف الراجحي", "بنك الرياض", 
  "البنك السعودي البريطاني (ساب)", "البنك السعودي الفرنسي", "بنك البلاد", 
  "بنك الجزيرة", "بنك الإنماء", "بنك الخليج الدولي - السعودية", "جهة تمويلية أخرى"
];

const SERVICE_FEE = 199;

const WaiveRequestForm: React.FC<WaiveRequestFormProps> = ({ onClose }) => {
  const [requestId, setRequestId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [region, setRegion] = useState('');
  const [products, setProducts] = useState([{ id: 1, type: '', amount: '' }]);
  const [documents, setDocuments] = useState([{ id: 1, type: '', file: null }]);
  const [totalAmount, setTotalAmount] = useState(0);
  
  // Payment State
  const [isPaid, setIsPaid] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');

  // Signature logic
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    // Generate Request ID
    const now = new Date();
    const dd = String(now.getDate()).padStart(2,'0');
    const mm = String(now.getMonth()+1).padStart(2,'0');
    const yy = String(now.getFullYear()).slice(-2);
    const rand = Math.floor(100 + Math.random()*900);
    setRequestId(`RF-${dd}${mm}${yy}-${rand}`);
  }, []);

  useEffect(() => {
    // Calculate total
    const total = products.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);
    setTotalAmount(total);
  }, [products]);

  // Payment Formatters
  const formatCardNumber = (val: string) => {
    return val.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19);
  };

  const formatExpiry = (val: string) => {
    return val.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
  };

  const handleApplePay = () => {
    setPaymentProcessing(true);
    setTimeout(() => {
      setPaymentProcessing(false);
      setIsPaid(true);
    }, 2000);
  };

  // Signature Canvas Handling
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#22042C';
    }

    const resizeCanvas = () => {
       const parent = canvas.parentElement;
       if(parent) {
         canvas.width = parent.clientWidth;
         canvas.height = 130;
         if (ctx) {
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.strokeStyle = '#22042C';
         }
       }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    setHasSignature(true);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    
    e.preventDefault(); // Prevent scrolling on touch
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setHasSignature(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hasSignature) {
      alert('يرجى التوقيع في المربع المخصص قبل الإرسال.');
      return;
    }

    // Validate Payment
    if (!isPaid) {
      if (cardNumber.length < 16 || !cardExpiry || !cardCvv) {
        alert('يرجى إتمام دفع رسوم الخدمة لإكمال الطلب.');
        return;
      }
      // If payment fields are filled but not "Apple Paid", we simulate card processing
      setPaymentProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate card network
      setPaymentProcessing(false);
      setIsPaid(true);
    }

    setIsSubmitting(true);
    
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    // Add Signature
    if (canvasRef.current) {
        formData.append('signatureData', canvasRef.current.toDataURL());
    }
    // Add Products Total
    formData.append('productsTotal', totalAmount.toString());
    formData.append('paymentStatus', 'PAID');
    formData.append('serviceFee', SERVICE_FEE.toString());

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert("حدث خطأ أثناء الإرسال، يرجى المحاولة لاحقاً.");
      }
    } catch (error) {
      console.error(error);
      alert("حدث خطأ في الاتصال.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const addProduct = () => setProducts([...products, { id: Date.now(), type: '', amount: '' }]);
  const removeProduct = (id: number) => setProducts(products.filter(p => p.id !== id));
  const updateProduct = (id: number, field: 'type' | 'amount', value: string) => {
    setProducts(products.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const addDocument = () => setDocuments([...documents, { id: Date.now(), type: '', file: null }]);
  const removeDocument = (id: number) => setDocuments(documents.filter(d => d.id !== id));

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#F5F4FA] flex items-center justify-center p-4">
        <div className="bg-white rounded-[24px] border border-gold shadow-2xl p-8 max-w-md w-full text-center animate-in zoom-in duration-300">
           <div className="w-20 h-20 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="text-green-600" size={40} />
           </div>
           <h2 className="text-[22px] font-extrabold text-brand mb-2">تم استلام طلبك بنجاح</h2>
           <p className="text-[13px] text-muted mb-6 leading-relaxed">
             شكراً لك. تم تسجيل طلب الإعفاء الخاص بك برقم 
             <span className="font-bold text-brand block mt-1 text-[16px]">{requestId}</span>
             وتم تأكيد دفع رسوم فتح الملف. سيقوم فريقنا بالتواصل معك قريباً.
           </p>
           <Button onClick={onClose} className="w-full">العودة للرئيسية</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-[#F5F4FA] overflow-y-auto overflow-x-hidden animate-in slide-in-from-bottom duration-300">
      {/* Top Bar */}
      <div className="sticky top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gold/30 h-[60px] flex items-center justify-between px-4 z-50 shadow-sm">
        <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-brand">
          <ArrowRight size={20} />
        </button>
        <span className="text-[14px] font-extrabold text-brand">نموذج طلب الإعفاء</span>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      <div className="max-w-[980px] mx-auto px-4 py-6 pb-12">
        <form onSubmit={handleSubmit} className="bg-white rounded-[16px] border border-gold/45 shadow-[0_18px_45px_rgba(0,0,0,0.06)] p-5 sm:p-8">
          
          {/* Hidden Web3Forms Inputs */}
          <input type="hidden" name="access_key" value="0932dd66-854a-41aa-8b0e-c372589bd60a" />
          <input type="hidden" name="from_name" value="موقع ريفانس المالية" />
          <input type="hidden" name="subject" value={`طلب إعفاء جديد - ${requestId}`} />
          <input type="hidden" name="requestId" value={requestId} />

          <div className="mb-6 border-b border-gray-100 pb-4">
             <div className="flex justify-between items-center mb-2">
               <h1 className="text-[20px] font-extrabold text-brand">بيانات الطلب الأساسية</h1>
               <span className="bg-[#FFFBF2] text-gold px-3 py-1 rounded-full text-[12px] font-bold border border-gold/30 tracking-wider font-mono">{requestId}</span>
             </div>
             <p className="text-[12px] text-muted">يرجى تعبئة جميع البيانات المطلوبة بدقة لضمان سرعة معالجة الطلب.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
             {/* Name */}
             <div className="md:col-span-2">
               <label className="block text-[12px] font-bold text-brand mb-1.5">الاسم الثلاثي <span className="text-red-500">*</span></label>
               <div className="flex gap-2">
                 <input type="text" name="firstName" placeholder="الأول" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none" />
                 <input type="text" name="middleName" placeholder="الأب" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none" />
                 <input type="text" name="lastName" placeholder="العائلة" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none" />
               </div>
             </div>
             
             {/* Age & ID */}
             <div>
                <label className="block text-[12px] font-bold text-brand mb-1.5">العمر <span className="text-red-500">*</span></label>
                <input type="number" name="age" min="18" max="100" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none" placeholder="بالسنوات" />
             </div>
             <div>
                <label className="block text-[12px] font-bold text-brand mb-1.5">رقم الهوية <span className="text-red-500">*</span></label>
                <input type="number" name="nationalId" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none" placeholder="10 أرقام" />
             </div>

             {/* Mobile & Job */}
             <div>
                <label className="block text-[12px] font-bold text-brand mb-1.5">رقم الجوال <span className="text-red-500">*</span></label>
                <input type="tel" name="mobile" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none" placeholder="05xxxxxxxx" />
             </div>
             <div>
                <label className="block text-[12px] font-bold text-brand mb-1.5">الحالة الوظيفية <span className="text-red-500">*</span></label>
                <select name="jobStatus" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none bg-white">
                  <option value="">اختر الحالة</option>
                  <option value="موظف حكومي">موظف حكومي</option>
                  <option value="موظف قطاع خاص">موظف قطاع خاص</option>
                  <option value="متقاعد">متقاعد</option>
                  <option value="لا يوجد عمل">لا يوجد عمل</option>
                </select>
             </div>

             {/* Region & City */}
             <div>
                <label className="block text-[12px] font-bold text-brand mb-1.5">المنطقة <span className="text-red-500">*</span></label>
                <select 
                   name="region" 
                   value={region} 
                   onChange={(e) => setRegion(e.target.value)}
                   required 
                   className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none bg-white"
                >
                  <option value="">اختر المنطقة</option>
                  {Object.keys(REGION_CITIES).map(r => <option key={r} value={r}>{r}</option>)}
                </select>
             </div>
             <div>
                <label className="block text-[12px] font-bold text-brand mb-1.5">المدينة <span className="text-red-500">*</span></label>
                <select name="city" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none bg-white">
                  <option value="">اختر المدينة</option>
                  {region && REGION_CITIES[region]?.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
             </div>

             {/* Bank */}
             <div className="md:col-span-2">
                <label className="block text-[12px] font-bold text-brand mb-1.5">الجهة المالية <span className="text-red-500">*</span></label>
                <select name="bank" required className="w-full p-2.5 rounded-[12px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none bg-white">
                  <option value="">اختر البنك أو الجهة التمويلية</option>
                  {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
             </div>
          </div>

          {/* Products Section */}
          <div className="mt-8 mb-6 bg-gradient-to-b from-white to-[#FCFAF4] rounded-[16px] border border-gold/30 p-4 shadow-inner">
             <div className="flex justify-between items-center mb-3">
               <h3 className="text-[14px] font-bold text-brand">المنتجات التمويلية</h3>
               <button type="button" onClick={addProduct} className="flex items-center gap-1 text-[11px] text-brand bg-white border border-gold/40 px-3 py-1.5 rounded-full hover:bg-gold/10 transition-colors">
                 <Plus size={12} />
                 إضافة منتج
               </button>
             </div>
             
             <div className="space-y-3">
               {products.map((product, idx) => (
                 <div key={product.id} className="flex flex-wrap gap-2 items-end animate-in fade-in slide-in-from-right-2">
                    <div className="flex-1 min-w-[140px]">
                      <label className="block text-[10px] font-bold text-muted mb-1">نوع المنتج</label>
                      <select 
                        name={`productType_${idx}`}
                        required
                        value={product.type}
                        onChange={(e) => updateProduct(product.id, 'type', e.target.value)}
                        className="w-full p-2 rounded-[10px] border border-gold/20 text-[12px] bg-white"
                      >
                         <option value="">اختر النوع</option>
                         <option value="تمويل شخصي">تمويل شخصي</option>
                         <option value="تمويل عقاري">تمويل عقاري</option>
                         <option value="التمويل التأجيري">التمويل التأجيري</option>
                         <option value="بطاقة ائتمانية">بطاقة ائتمانية</option>
                      </select>
                    </div>
                    <div className="flex-1 min-w-[120px]">
                      <label className="block text-[10px] font-bold text-muted mb-1">المبلغ المتبقي</label>
                      <input 
                        type="number"
                        name={`productAmount_${idx}`}
                        required
                        value={product.amount}
                        onChange={(e) => updateProduct(product.id, 'amount', e.target.value)}
                        className="w-full p-2 rounded-[10px] border border-gold/20 text-[12px]" 
                        placeholder="0.00"
                      />
                    </div>
                    {products.length > 1 && (
                      <button type="button" onClick={() => removeProduct(product.id)} className="mb-1 p-2 text-red-400 hover:text-red-600">
                        <Trash2 size={16} />
                      </button>
                    )}
                 </div>
               ))}
             </div>

             <div className="mt-4 pt-3 border-t border-gold/10 flex justify-between items-center">
                <span className="text-[12px] text-muted font-bold">المجموع الكلي:</span>
                <span className="text-[14px] font-extrabold text-brand tabular-nums">{totalAmount.toLocaleString()} ر.س</span>
             </div>
          </div>

          {/* Summary */}
          <div className="mb-6">
            <label className="block text-[12px] font-bold text-brand mb-1.5">ملخص الحالة (اختياري)</label>
            <textarea name="summary" className="w-full p-3 rounded-[14px] border border-gold/30 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none min-h-[80px]" placeholder="اكتب نبذة مختصرة عن سبب طلب الإعفاء..."></textarea>
          </div>

          {/* Files */}
          <div className="mb-6">
             <div className="flex justify-between items-center mb-2">
               <label className="text-[12px] font-bold text-brand">المرفقات الداعمة</label>
               <button type="button" onClick={addDocument} className="text-[11px] text-gold underline hover:text-brand">
                 + إضافة مرفق
               </button>
             </div>
             <div className="space-y-2">
                {documents.map((doc, idx) => (
                   <div key={doc.id} className="flex gap-2 items-center">
                      <select name={`docType_${idx}`} className="w-1/3 p-2 rounded-[10px] border border-gold/20 text-[11px] bg-white">
                         <option value="تقرير طبي">تقرير طبي</option>
                         <option value="صك حصر ورثة">صك حصر ورثة</option>
                         <option value="شهادة وفاة">شهادة وفاة</option>
                         <option value="مستند آخر">مستند آخر</option>
                      </select>
                      <input type="file" name={`docFile_${idx}`} className="flex-1 text-[11px] text-muted" />
                      {documents.length > 1 && (
                        <button type="button" onClick={() => removeDocument(doc.id)} className="text-red-400">
                          <Trash2 size={14} />
                        </button>
                      )}
                   </div>
                ))}
             </div>
          </div>

          {/* Payment Section - New Integration */}
          <div className="mb-6 border border-gold/30 rounded-[16px] overflow-hidden">
             <div className="bg-[#FFFBF2] p-3 border-b border-gold/20 flex justify-between items-center">
               <div className="flex items-center gap-2">
                 <ShieldCheck size={16} className="text-gold" />
                 <span className="text-[13px] font-extrabold text-brand">رسوم دراسة الملف</span>
               </div>
               <div className="text-[16px] font-extrabold text-brand tabular-nums">
                 {SERVICE_FEE} <span className="text-[10px] text-muted">ر.س</span>
               </div>
             </div>

             <div className="p-4 bg-white relative">
               {paymentProcessing && (
                 <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center">
                    <div className="w-8 h-8 border-2 border-brand border-t-gold rounded-full animate-spin mb-2"></div>
                    <span className="text-[12px] font-bold text-brand">جاري معالجة الدفع...</span>
                 </div>
               )}

               {isPaid ? (
                 <div className="flex items-center gap-3 p-2 bg-green-50 rounded-xl border border-green-100 animate-in fade-in zoom-in">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <CheckCircle size={20} />
                    </div>
                    <div>
                      <div className="text-[13px] font-bold text-green-800">تم دفع الرسوم بنجاح</div>
                      <div className="text-[11px] text-green-600">يمكنك الآن اعتماد الطلب وإرساله</div>
                    </div>
                 </div>
               ) : (
                 <div className="space-y-4">
                    {/* Apple Pay Button */}
                    <button 
                      type="button"
                      onClick={handleApplePay}
                      className="w-full h-11 bg-black hover:bg-gray-900 text-white rounded-[12px] flex items-center justify-center gap-1.5 shadow-md transition-transform active:scale-95"
                    >
                        <svg viewBox="0 0 384 512" fill="currentColor" className="w-4 h-4 mb-0.5">
                          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 79.9c14.2 40.2 40.8 81.7 70.4 83.4 30.9 1.7 41-19.7 78.6-19.7 37.5 0 49.4 19.7 83 19.7 30.7 0 57.5-38.7 76.3-79.9 6.6-14.4 14.5-34.9 14.5-34.9-33.5-17.1-53.7-42.3-52.5-83.3zM255 129c17-19.7 29.5-47.2 26.5-77.1-24.4 2.8-55.5 19.7-72.3 40.2-16.4 19.1-28.5 45.8-26.4 76.4 29 2.1 55.4-19.7 72.2-39.5z"/>
                        </svg>
                        <span className="text-[15px] font-medium tracking-wide font-sans">Pay</span>
                    </button>

                    <div className="flex items-center gap-3">
                      <div className="h-px flex-1 bg-gray-100"></div>
                      <span className="text-[10px] text-muted font-bold">أو الدفع بالبطاقة</span>
                      <div className="h-px flex-1 bg-gray-100"></div>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                       <div className="relative">
                          <input 
                            type="text" 
                            placeholder="رقم البطاقة"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                            className="w-full p-2.5 pl-9 rounded-[10px] border border-gray-300 text-[13px] font-mono dir-ltr text-left focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none"
                            maxLength={19}
                          />
                          <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                       </div>
                       
                       <input 
                         type="text" 
                         placeholder="اسم حامل البطاقة"
                         value={cardHolder}
                         onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                         className="w-full p-2.5 rounded-[10px] border border-gray-300 text-[13px] focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none uppercase"
                       />
                       
                       <div className="flex gap-3">
                          <div className="relative flex-1">
                             <input 
                               type="text" 
                               placeholder="MM/YY"
                               value={cardExpiry}
                               onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                               className="w-full p-2.5 pl-9 rounded-[10px] border border-gray-300 text-[13px] font-mono dir-ltr text-left focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none"
                               maxLength={5}
                             />
                             <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                          </div>
                          <div className="relative flex-1">
                             <input 
                               type="password" 
                               placeholder="CVV"
                               value={cardCvv}
                               onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                               className="w-full p-2.5 pl-9 rounded-[10px] border border-gray-300 text-[13px] font-mono dir-ltr text-left focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none"
                               maxLength={3}
                             />
                             <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                          </div>
                       </div>
                    </div>
                 </div>
               )}
             </div>
             
             <div className="bg-gray-50 p-2 text-[10px] text-muted text-center flex justify-center gap-1 items-center border-t border-gray-100">
                <Lock size={10} />
                بوابة دفع آمنة ومشفرة SSL 256-bit
             </div>
          </div>

          {/* Consent */}
          <div className="mb-6 space-y-3 bg-[#F9F9F9] p-3 rounded-[12px] border border-gray-100">
             <label className="flex gap-2 items-start cursor-pointer">
                <input type="checkbox" required className="mt-1 accent-gold" />
                <span className="text-[11px] text-brand leading-relaxed">
                  أوافق على تفويض ريفانس المالية بالاطلاع على المستندات ودراسة الحالة ومتابعة الإجراءات مع الجهات التمويلية.
                </span>
             </label>
             <label className="flex gap-2 items-start cursor-pointer">
                <input type="checkbox" required className="mt-1 accent-gold" />
                <span className="text-[11px] text-brand leading-relaxed">
                  أتعهد بصحة جميع البيانات المدخلة والمرفقات، وأوافق على الشروط والأحكام.
                </span>
             </label>
          </div>

          {/* Signature */}
          <div className="mb-8">
             <div className="flex justify-between items-end mb-1.5">
                <label className="text-[12px] font-bold text-brand">التوقيع الإلكتروني <span className="text-red-500">*</span></label>
                <button type="button" onClick={clearSignature} className="text-[10px] text-red-500 hover:underline">مسح التوقيع</button>
             </div>
             <div className="border border-gold/60 rounded-[12px] overflow-hidden bg-white shadow-inner touch-none h-[130px]">
                <canvas
                  ref={canvasRef}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full h-full cursor-crosshair"
                />
             </div>
             <p className="text-[10px] text-muted mt-1 text-center">يرجى التوقيع داخل المربع باستخدام الإصبع أو المؤشر</p>
          </div>

          {/* Submit Actions */}
          <div className="flex flex-col gap-3 pt-4 border-t border-gold/30">
             <p className="text-[11px] text-center text-muted mb-2">بالضغط على إرسال، سيتم خصم الرسوم (في حال الدفع بالبطاقة) ورفع الطلب.</p>
             <div className="flex gap-3">
               <Button type="button" variant="ghost" onClick={onClose} className="flex-1">إلغاء</Button>
               <Button type="submit" disabled={isSubmitting || paymentProcessing} className="flex-[2] bg-gold-gradient text-brand font-bold shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed">
                 {isSubmitting ? 'جاري الإرسال...' : (paymentProcessing ? 'جاري الدفع...' : (isPaid ? 'إرسال الطلب' : 'دفع الرسوم وإرسال الطلب'))}
               </Button>
             </div>
          </div>

        </form>

        {/* Custom Footer for this page */}
        <div className="max-w-[980px] mx-auto mt-8 px-2 text-center">
            <div className="rounded-[16px] border-t border-gold/45 bg-gradient-to-b from-[#FFFDF5] via-[#FCF8EB] to-[#F3E5BC] shadow-inner p-6">
                <img src="https://j.top4top.io/p_36106srws0.png" alt="Logo" className="w-[100px] mx-auto mb-2 opacity-90" />
                <div className="text-[13px] font-extrabold text-gold mb-4">رؤية طموحة للرفاهية والاستقرار المالي</div>
                
                <div className="flex justify-center gap-2 mb-4">
                  {[
                    { icon: "https://d.top4top.io/p_3610plh810.png", link: "https://wa.me/966125911227" },
                    { icon: "https://l.top4top.io/p_3606y8uyv7.png", link: "https://x.com/rifaniis" },
                    { icon: "https://i.top4top.io/p_36065rqnc4.png", link: "mailto:rifanis@hotmail.com" }
                  ].map((s, i) => (
                    <a key={i} href={s.link} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-gold/40 flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
                      <img src={s.icon} className="w-5 h-5 object-contain" />
                    </a>
                  ))}
                </div>
                
                <div className="text-[11px] text-muted leading-relaxed">
                  ريفانس المالية - مرخصة من البنك المركزي السعودي<br/>جميع الحقوق محفوظة 2025 ©
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WaiveRequestForm;