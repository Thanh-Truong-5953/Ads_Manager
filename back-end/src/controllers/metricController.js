const prisma = require('../prisma/client');

exports.recordClick = async (req, res, next) => {
  try {
    const { adId } = req.body;
    if (!adId) return res.status(400).json({ error: 'adId required' });
    const ad = await prisma.ad.findUnique({ where: { id: Number(adId) } });
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    const click = await prisma.click.create({ data: { adId: Number(adId) } });
    res.json(click);
  } catch (err) { next(err); }
};

exports.recordImpression = async (req, res, next) => {
  try {
    const { adId } = req.body;
    if (!adId) return res.status(400).json({ error: 'adId required' });
    const ad = await prisma.ad.findUnique({ where: { id: Number(adId) } });
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    const imp = await prisma.impression.create({ data: { adId: Number(adId) } });
    res.json(imp);
  } catch (err) { next(err); }
};

exports.getMetricsByAd = async (req, res, next) => {
  try {
    const adId = Number(req.params.adId);
    const clicks = await prisma.click.count({ where: { adId } });
    const impressions = await prisma.impression.count({ where: { adId } });
    res.json({ adId, clicks, impressions, ctr: impressions ? clicks / impressions : 0 });
  } catch (err) { next(err); }
};
