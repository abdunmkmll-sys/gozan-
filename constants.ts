
import { Product, Category } from './types';

// قوالب الأسماء - تم تحديث قسم الأزياء لإزالة المنتجات النسائية الصريحة
const productTemplates: Record<string, string[]> = {
  [Category.ELECTRONICS]: ["جوال برو", "لابتوب فائق السرعة", "شاشة 4K", "لوحة مفاتيح ميكانيكية", "فأرة لاسلكية", "كاميرا احترافية", "سماعات رأس محيطية", "شاحن متنقل سريع", "جهاز لوحي مطور"],
  [Category.FASHION]: ["قميص قطني فاخر", "بنطال جينز عصري", "حذاء رياضي مريح", "سترة شتوية أنيقة", "معطف رسمي فاخر", "وشاح صوفي", "قبعة رياضية", "نظارات شمسية فاخرة", "بدلة رسمية كاملة"],
  [Category.HOME]: ["أريكة مريحة", "طاولة طعام خشبية", "مصباح مكتبي ذكي", "طقم أواني فاخر", "سجادة فارسية", "لوحة جدارية فنية", "خزانة ملابس واسعة", "ماكينة قهوة احترافية", "منقي هواء"],
  [Category.PERFUMES]: ["عطر اللافندر الملكي", "بخور العود الفاخر", "مسك أبيض خالص", "عطر فرنسي مركز", "زيوت عطرية طبيعية", "عطر الصندل", "عطر شرقي دافئ", "مجموعة هدايا عطرية"],
  [Category.WATCHES]: ["ساعة كلاسيكية جلد", "ساعة رياضية متينة", "ساعة ذهبية عيار 18", "ساعة غوص محترفة", "ساعة سويسرية فاخرة", "ساعة ذكية متطورة", "ساعة يد ميكانيكية", "ساعة رجالية أنيقة"],
  [Category.ENTERTAINMENT]: ["لعبة ذكاء خشبية", "جهاز ألعاب منزلي", "كرسي قيمنق مريح", "ميكروفون تسجيل", "إضاءة RGB للغرفة", "نظارة واقع افتراضي", "طاولة بلياردو مصغرة", "مجموعة ألعاب ورقية"],
  [Category.CARS]: ["رولز رويس فانتوم", "لامبورغيني أفينتادور", "فيراري SF90", "بوجاتي تشيرون", "مرسيدس مايباخ", "بنتلي كونتيننتال", "بورش 911 توربو", "أستون مارتن DBS", "ماكلارين 720S", "باغاني هويرا", "كونيجسيج جيسكو"]
};

// كلمات مفتاحية للصور لضمان الدقة - تم تحديث كلمات الأزياء لتكون أكثر حيادية أو رجالية
const categoryImageKeywords: Record<string, string> = {
  [Category.ELECTRONICS]: "tech,gadget",
  [Category.FASHION]: "men-fashion,style",
  [Category.HOME]: "furniture,interior",
  [Category.PERFUMES]: "perfume,fragrance",
  [Category.WATCHES]: "watch,luxury",
  [Category.ENTERTAINMENT]: "gaming,fun",
  [Category.CARS]: "supercar,luxury-car"
};

const generateProducts = (): Product[] => {
  const products: Product[] = [];
  
  // تم حذف "صديق محشش" لضمان جدية واحترافية المتجر بناءً على طلبك

  // 1. توليد 60 سيارة فاخرة بأسعار فوق 1,000,000 ريال مع صور سيارات حقيقية
  const carTemplates = productTemplates[Category.CARS];
  for (let i = 1; i <= 60; i++) {
    const templateName = carTemplates[Math.floor(Math.random() * carTemplates.length)];
    const price = Math.floor(Math.random() * 4000000) + 1000001; 
    const rating = parseFloat((Math.random() * (5 - 4.5) + 4.5).toFixed(1));
    
    products.push({
      id: i,
      name: `${templateName} إصدار خاص #${i}`,
      description: `سيارة فاخرة فائقة الأداء بمواصفات حصرية. محرك جبار، مقصورة من أجود أنواع الجلود، وتقنيات قيادة ذاتية متطورة.`,
      price: price,
      category: Category.CARS,
      image: `https://loremflickr.com/800/600/supercar,luxurycar?random=${i}`,
      rating: rating,
      featured: true
    });
  }

  // 2. توليد باقي المنتجات (حتى 1100)
  const categories = Object.values(Category).filter(c => c !== Category.ALL && c !== Category.CARS);
  
  for (let i = 61; i <= 1100; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const templates = productTemplates[category] || ["منتج مميز"];
    const templateName = templates[Math.floor(Math.random() * templates.length)];
    const keyword = categoryImageKeywords[category] || "product";
    
    const name = `${templateName} #${i}`;
    const price = Math.floor(Math.random() * 4950) + 50;
    const rating = parseFloat((Math.random() * (5 - 3) + 3).toFixed(1));
    
    products.push({
      id: i,
      name: name,
      description: `استمتع بجودة عالية وتصميم فريد مع ${name}. هذا المنتج مصمم ليلبي احتياجاتك اليومية بأفضل الخامات العالمية.`,
      price: price,
      category: category,
      image: `https://loremflickr.com/600/600/${keyword}?random=${i}`,
      rating: rating,
      featured: Math.random() > 0.98
    });
  }

  return products;
};

export const PRODUCTS: Product[] = generateProducts();
