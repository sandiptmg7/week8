import {Router} from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import {signToken, requireAuth, requireRole} from '../middleware/auth.js';

const router = Router();

router.post('/signup', async (req, res) => {
    const {email, password} = req.body ?? {};
    // Both must be text: a number would crash bcrypt, an object could be a query.
    const emailOk = typeof email === 'string' && email.trim() !== '';
    const passwordOk = typeof password === 'string' && password.length >= 8;
    if (!emailOk || !passwordOk) {
        return res.status(400).json({
            error: 'An email and a password of at least 8 characters are required',
        });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({email, passwordHash});
    const token = signToken(user);
    res.status(201).json({user, token});
});

router.post('/login', async (req, res) => {
    const {email, password} = req.body ?? {};
    const user = await User.findOne({email: String(email ?? '').toLowerCase()});
    const ok = user && (await bcrypt.compare(String(password ?? ''), user.passwordHash));
    if (!ok) {
        return res.status(401).json({error: 'Email or password is wrong'});
    }
    res.json({token: signToken(user), user});
});

router.get('/me', requireAuth, async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(401).json({error: 'Log in first'});
    }
    res.json(user);
});
router.get('/users', requireAuth,requireRole('librarian'), async (req, res) => {
    const users = await User.find();
    res.json(users);
});

export default router;
