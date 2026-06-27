const express = require("express");

const router = express.Router();

const jwt = require("jsonwebtoken");
const { authenticateToken } = require("../middleware/auth");
const Organisations = require("../models/Organisation");

/**
 * @swagger
 * /api/super-admin/login:
 *   post:
 *     summary: Super Admin Login
 *     tags:
 *       - Super Admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: superadmain@gmail.com
 *               password:
 *                 type: string
 *                 example: superadmin@123
 *     responses:
 *       200:
 *         description: Login success
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (email === "superadmain@gmail.com" && password === "superadmin@123") {
        const token = jwt.sign(
            { email, role: 'SUPER_ADMIN' },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }

        )

        return res.status(200).json({ token })
    }

    return res.status(401).json({ error: "invallid" });
})

router.post('/create-org', authenticateToken, async (req, res) => {

    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ error: "Organization Name is required" })
        }

        const org = await Organisations.create({name});
        return res.status(200).json(org)
    }
    catch (error) {
        return res.status(201).json({ error: error.message })
    }

})


router.get('/getallorg', async (req, res) => {

    try {
        const getOrg = await Organisations.findAll();

        return res.status(200).json(getOrg);
    }
    catch (error) {
        return res.status(201).json({ error: error.message })
    }

})

module.exports = router;