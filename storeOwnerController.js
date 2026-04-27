const { Store, Rating, User } = require('../models');

exports.getDashboard = async (req, res) => {
  try {
    const store = await Store.findOne({
      where: { ownerId: req.user.id },
      include: [
        {
          model: Rating,
          as: 'ratings',
          include: [
            {
              model: User,
              as: 'user',
              attributes: ['id', 'name', 'email'],
            },
          ],
        },
      ],
    });

    if (!store) {
      return res.status(404).json({ message: 'No store found for this owner' });
    }

    const ratings = store.ratings || [];
    const avgRating = ratings.length
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
      : null;

    res.json({ store, avgRating, totalRatings: ratings.length });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
