const models = require("../models");

const createRocket = async (req, res) => {
  try {
    const rocket = await models.Rocket.create(req.body);
    return res.status(201).json({ rocket });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const getAllRockets = async (req, res) => {
  try {
    const rockets = await models.Rocket.findAll();
    return res.status(200).json({ rockets });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

const getRocketById = async (req, res) => {
  try {
    const { id } = req.params;
    const rocket = await models.Rocket.findOne({
      where: { id: id }
    });
    if (rocket) {
      return res.status(200).json({ rocket });
    }
    return res.status(404).send("Rocket with the specified ID does not exists");
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

const updateRocket = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await models.Rocket.update(req.body, {
      where: { id: id }
    });
    if (updated) {
      const updatedRocket = await models.Rocket.findOne({ where: { id: id } });
      return res.status(200).json({ rocket: updatedRocket });
    }
    throw new Error('Rocket not found');
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

const deleteRocket = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await models.Rocket.destroy({
      where: { id: id }
    });
    if (deleted) {
      return res.status(204).send("Rocket deleted");
    }
    throw new Error("Rocket not found");
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

module.exports = {
  createRocket,
  getAllRockets,
  getRocketById,
  updateRocket,
  deleteRocket
};