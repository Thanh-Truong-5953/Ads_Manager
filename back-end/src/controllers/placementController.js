const prisma = require('../prisma/client');

exports.create = async (req, res, next) => {
  try {
    const { name, description, width, height } = req.body;
    const placement = await prisma.adPlacement.create({ data: { name, description, width: width ? Number(width) : null, height: height ? Number(height) : null } });
    res.json(placement);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const placements = await prisma.adPlacement.findMany();
    res.json(placements);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const placement = await prisma.adPlacement.findUnique({ where: { id } });
    if (!placement) return res.status(404).json({ error: 'Placement not found' });
    res.json(placement);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const data = {};
    if (req.body.name) data.name = req.body.name;
    if (req.body.description) data.description = req.body.description;
    if (req.body.width !== undefined) data.width = req.body.width ? Number(req.body.width) : null;
    if (req.body.height !== undefined) data.height = req.body.height ? Number(req.body.height) : null;
    const updated = await prisma.adPlacement.update({ where: { id }, data });
    res.json(updated);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    await prisma.adPlacement.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) { next(err); }
};
