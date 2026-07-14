import { Router } from 'express'
import multer from 'multer'
import { storageFor, imageFilter, limits } from '../Config/multerConfig'
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../Controllers/userController'
import { protect } from '../middlewares/authMiddleware'
import admin from '../middlewares/adminMiddleware'

const router = Router()
const upload = multer({ storage: storageFor('users'), fileFilter: imageFilter, limits })

router.use(protect, admin)

router.get('/', getUsers)
router.get('/:id', getUserById)
router.post('/', upload.single('profileImage'), createUser)
router.put('/:id', upload.single('profileImage'), updateUser)
router.delete('/:id', deleteUser)

export default router
