const express = require('express');
const router = express.Router();
const FeatureFlag = require('../models/FeatureFlag');
const { authenticateToken } = require('../middleware/auth');

router.post('/create', authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== 'ORG_ADMIN') {
            return res.status(403).json({ error: 'Admin access required.' });
        }

        const { flagKey, isEnabled } = req.body;
        const flag = await FeatureFlag.create({
            flagKey,
            isEnabled: isEnabled || false,
            organizationId: req.user.organizationId
        });

        return res.status(201).json(flag);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.get('/list', authenticateToken, async (req, res) => {
    try {
        const flags = await FeatureFlag.findAll({
            where: { organizationId: req.user.organizationId }
        });
        return res.status(200).json(flags);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.patch('/toggle/:id', authenticateToken, async (req, res) => {
    try {
        const { isEnabled } = req.body;
        const flag = await FeatureFlag.findOne({
            where: { id: req.params.id, organizationId: req.user.organizationId }
        });

        if (!flag) return res.status(404).json({ error: 'Feature flag not found.' });

        flag.isEnabled = isEnabled;
        await flag.save();

        return res.status(200).json(flag);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.post('/check', authenticateToken, async (req, res) => {
    try {
        const { flagKey } = req.body;
        const flag = await FeatureFlag.findOne({
            where: { flagKey, organizationId: req.user.organizationId }
        });

        return res.status(200).json({
            flagKey,
            isEnabled: flag ? flag.isEnabled : false
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});


router.get('/evaluate/:organizationId/:id', authenticateToken, async (req, res) => {

    const { organizationId, id } = req.params;

    try {

        const flag = await FeatureFlag.findOne({
            where: {
                id: id,
                organizationId: organizationId
            }
        });


        if (!flag) {
            return res.status(200).json({
                isEnabled: 0
            });
        }


        return res.status(200).json({
            isEnabled: flag.isEnabled
        });


    } catch(error) {

        return res.status(500).json({
            error:error.message
        });

    }

});




module.exports = router;