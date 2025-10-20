const prisma = require('../prisma/client');

exports.create = async (req, res, next) => {
  try {
    const { name, budget } = req.body;
    const ownerId = req.user.id;
    const campaign = await prisma.campaign.create({ data: { name, budget: Number(budget) || 0, ownerId } });
    res.json(campaign);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    // Admins see all campaigns; advertisers see only own
    const where = req.user.role === 'ADMIN' ? {} : { ownerId: req.user.id };
    const campaigns = await prisma.campaign.findMany({ where, include: { owner: { select: { id: true, email: true } }, ads: true } });
    res.json(campaigns);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const campaign = await prisma.campaign.findUnique({ where: { id }, include: { ads: true, owner: true } });
    if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
    // ensure advertiser can only access own
    if (req.user.role !== 'ADMIN' && campaign.ownerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    res.json(campaign);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const data = {};
    if (req.body.name) data.name = req.body.name;
    if (req.body.budget) data.budget = Number(req.body.budget);

    const campaign = await prisma.campaign.findUnique({ where: { id } });
    if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
    if (req.user.role !== 'ADMIN' && campaign.ownerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    const updated = await prisma.campaign.update({ where: { id }, data });
    res.json(updated);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const campaign = await prisma.campaign.findUnique({ where: { id } });
    if (!campaign) return res.status(404).json({ error: 'Campaign not found' });
    if (req.user.role !== 'ADMIN' && campaign.ownerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await prisma.campaign.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) { next(err); }
};
