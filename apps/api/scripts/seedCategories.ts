import 'dotenv/config'
import mongoose from 'mongoose'
import Category from '../Models/Category'
import Subcategory from '../Models/Subcategory'

const categories = [
  {
    name: 'أخبار محلية',
    slug: 'local-news',
    description: 'أحدث الأخبار المحلية',
    subcategories: ['أخبار المدن', 'الحكومة والسياسة', 'الأمن والقضاء'],
  },
  {
    name: 'أخبار دولية',
    slug: 'international-news',
    description: 'أبرز الأحداث العالمية',
    subcategories: ['أوروبا', 'أمريكا', 'آسيا', 'الشرق الأوسط', 'أفريقيا'],
  },
  {
    name: 'تكنولوجيا',
    slug: 'technology',
    description: 'آخر أخبار التقنية والابتكار',
    subcategories: ['الذكاء الاصطناعي', 'الهواتف الذكية', 'الألعاب', 'الأمن السيبراني'],
  },
  {
    name: 'اقتصاد',
    slug: 'economy',
    description: 'أخبار الأسواق المالية والاقتصاد',
    subcategories: ['الأسواق المالية', 'الشركات', 'العملات الرقمية', 'العقارات'],
  },
  {
    name: 'رياضة',
    slug: 'sports',
    description: 'آخر أخبار الرياضة',
    subcategories: ['كرة القدم', 'كرة السلة', 'التنس', 'الرياضات الإلكترونية'],
  },
  {
    name: 'علوم وصحة',
    slug: 'science-health',
    description: 'أخبار العلوم والطب والصحة',
    subcategories: ['الطب والصحة', 'الفضاء والكون', 'البيئة', 'الأبحاث العلمية'],
  },
  {
    name: 'ثقافة وفنون',
    slug: 'culture-arts',
    description: 'الفن والثقافة والترفيه',
    subcategories: ['السينما', 'الموسيقى', 'الكتب', 'المسرح'],
  },
]

function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\u0600-\u06FF-]/g, '')
}

async function seed() {
  await mongoose.connect(process.env.MONGODB_URL as string)

  for (const cat of categories) {
    let category = await Category.findOne({ slug: cat.slug })

    if (!category) {
      category = await Category.create({
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
      })
      console.log(`✓ Category created: ${cat.name}`)
    } else {
      console.log(`- Category exists: ${cat.name}`)
    }

    for (const subName of cat.subcategories) {
      const subSlug = slugify(subName)
      const existingSub = await Subcategory.findOne({ slug: subSlug, category: category._id })
      if (!existingSub) {
        await Subcategory.create({ name: subName, slug: subSlug, category: category._id })
        console.log(`  ✓ Subcategory created: ${subName}`)
      } else {
        console.log(`  - Subcategory exists: ${subName}`)
      }
    }
  }

  await mongoose.disconnect()
  console.log('\nSeeding complete.')
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
