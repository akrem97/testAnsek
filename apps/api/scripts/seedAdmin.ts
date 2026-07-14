import 'dotenv/config'
import mongoose from 'mongoose'
import User from '../Models/User'

const ADMIN = {
  fullName: process.env.SEED_ADMIN_NAME,
  email: process.env.SEED_ADMIN_EMAIL,
  password: process.env.SEED_ADMIN_PASSWORD,
  role: 'admin' as const,
}

async function seed() {
  await mongoose.connect(process.env.MONGODB_URL as string)

  const existing = await User.findOne({ email: ADMIN.email })
  if (existing) {
    console.log(`Admin already exists: ${ADMIN.email}`)
    await mongoose.disconnect()
    return
  }

  await User.create(ADMIN)
  console.log(`Admin created: ${ADMIN.email}`)
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
