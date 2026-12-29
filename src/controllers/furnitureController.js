import Furniture from "../models/Furniture.js";
import fileService from "../services/fileService.js";

export default new (class FurnitureController {
  async CreateFurniture(req, res) {
    try {
      const { title, material, price, width, height, categoryId } = req.body;

      if (!title || !material || !price || !width || !height || !categoryId) {
        return res.status(400).json({ message: "Заполните все обязательные поля" });
      }

      const imagesPath = [];

      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images];

        for (const file of files) {
          const checkFile = await fileService.saveFile(file);
          imagesPath.push(checkFile);
        }
      }

      const newFurniture = await Furniture.create({
        title,
        material,
        price,
        width,
        height,
        categoryId,
        userId: req.user._id,
        images: imagesPath,
      });

      res.status(201).json(newFurniture);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при добавлении мебели: " + err.message });
    }
  }

  async GetAllFurniture(req, res) {
    try {
      const { categoryId, material, price, width } = req.query;
      const filter = {};

      if (categoryId) filter.categoryId = categoryId;
      if (material) filter.material = material;
      if (price) filter.price = { $lte: Number(price) };
      if (width) filter.width = { $lte: Number(width) };

      const furniture = await Furniture.find(filter).populate("categoryId");
      res.status(200).json(furniture);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении списка мебели: " + err.message });
    }
  }

  async GetFurnitureById(req, res) {
    try {
      const { id } = req.params;
      const furniture = await Furniture.findById(id).populate("categoryId");

      if (!furniture) {
        return res.status(404).json({ message: "Мебель не найдена" });
      }

      res.status(200).json(furniture);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении мебели: " + err.message });
    }
  }

  async UpdateFurniture(req, res) {
    try {
      const { id } = req.params;
      const { title, material, price, width, height, categoryId, images } = req.body;

      const furniture = await Furniture.findByIdAndUpdate(
        id,
        { title, material, price, width, height, categoryId, images },
        { new: true }
      );

      if (!furniture) {
        return res.status(404).json({ message: "Мебель не найдена" });
      }

      res.status(200).json(furniture);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при обновлении мебели: " + err.message });
    }
  }

  async DeleteFurniture(req, res) {
    try {
      const { id } = req.params;
      const furniture = await Furniture.findByIdAndDelete(id);

      if (!furniture) {
        return res.status(404).json({ message: "Мебель не найдена" });
      }

      res.status(200).json(furniture);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении мебели: " + err.message });
    }
  }
})();
