const prisma = require('../prisma/client');

exports.create = async (req, res, next) => {
  try {
    const { campaignId, title, content, placementId } = req.body;
    const campaign = await prisma.campaign.findUnique({ where: { id: Number(campaignId) } });
    if (!campaign) return res.status(400).json({ error: 'Invalid campaignId' });
    if (req.user.role !== 'ADMIN' && campaign.ownerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    const ad = await prisma.ad.create({ data: { campaignId: Number(campaignId), title, content, placementId: placementId ? Number(placementId) : null } });
    res.json(ad);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    // show ads for campaigns user has access to
    const where = req.user.role === 'ADMIN' ? {} : { campaign: { ownerId: req.user.id } };
    const ads = await prisma.ad.findMany({ where, include: { campaign: true, placement: true } });
    res.json(ads);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const ad = await prisma.ad.findUnique({ where: { id }, include: { campaign: true, placement: true } });
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    if (req.user.role !== 'ADMIN' && ad.campaign.ownerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    res.json(ad);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const ad = await prisma.ad.findUnique({ where: { id }, include: { campaign: true } });
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    if (req.user.role !== 'ADMIN' && ad.campaign.ownerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    const data = {};
    if (req.body.title) data.title = req.body.title;
    if (req.body.content) data.content = req.body.content;
    if (req.body.placementId !== undefined) data.placementId = req.body.placementId ? Number(req.body.placementId) : null;

    const updated = await prisma.ad.update({ where: { id }, data });
    res.json(updated);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const ad = await prisma.ad.findUnique({ where: { id }, include: { campaign: true } });
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    if (req.user.role !== 'ADMIN' && ad.campaign.ownerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await prisma.ad.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) { next(err); }
};
