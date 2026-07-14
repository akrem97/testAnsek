import { Router } from 'express';
import { createContact, getContacts, markAsRead, deleteContact } from '../Controllers/contactController';
import { validateContact } from '../validations/validators';
import { protect } from '../middlewares/authMiddleware';
import admin from '../middlewares/adminMiddleware';

const router = Router();

router.post('/', validateContact, createContact);
router.get('/', protect, admin, getContacts);
router.patch('/:id/read', protect, admin, markAsRead);
router.delete('/:id', protect, admin, deleteContact);

export default router;
