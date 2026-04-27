const { Store, Rating, User } = require('../models');
const { Op } = require('sequelize');

exports.getStores = async (req, res) => {
  try {
    const { name, address, sortBy = 'name', sortOrder = 'ASC' } = req.query;

    const where = {};
    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };

    const validSortFields = ['name', 'address', 'createdAt'];
    const orderField = validSortFields.includes(sortBy) ? sortBy : 'name';
    const order = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const stores = await Store.findAll({
      where,
      include: [{ model: Rating, as: 'ratings', attributes: ['rating', 'userId'] }],
      order: [[orderField, order]],
    });

    const userId = req.user?.id;

    const storesWithRating = stores.map((store) => {
      const s = store.toJSON();
      const ratings = s.ratings || [];
      s.avgRating = ratings.length
        ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
        : null;
      s.userRating = userId
        ? (ratings.find((r) => r.userId === userId) || null)?.rating || null
        : null;
      delete s.ratings;
      return s;
    });

    res.json({ stores: storesWithRating });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.submitRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const userId = req.user.id;

    const store = await Store.findByPk(storeId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    const [ratingRecord, created] = await Rating.findOrCreate({
      where: { userId, storeId },
      defaults: { rating },
    });

    if (!created) {
      ratingRecord.rating = rating;
      await ratingRecord.save();
    }

    res.json({
      message: created ? 'Rating submitted successfully' : 'Rating updated successfully',
      rating: ratingRecord,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
