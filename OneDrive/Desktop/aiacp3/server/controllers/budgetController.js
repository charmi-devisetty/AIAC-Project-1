const Budget = require('../models/Budget');

exports.getBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({ userId: req.user.id });
    if (!budget) return res.json({ monthlyBudget: 0 });
    res.json(budget);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.setBudget = async (req, res) => {
  try {
    const { monthlyBudget } = req.body;
    if (monthlyBudget === undefined)
      return res.status(400).json({ message: 'Monthly budget is required' });

    const budget = await Budget.findOneAndUpdate(
      { userId: req.user.id },
      { monthlyBudget },
      { new: true, upsert: true }
    );
    res.json(budget);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
