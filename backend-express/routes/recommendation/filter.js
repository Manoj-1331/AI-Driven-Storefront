import express from "express";
import Product from "../../models/Product.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const intent = req.body;

    const q = {};

    if (intent.filters.categories?.length > 0) {
      q.category = { $in: intent.filters.categories };
    }

    if (intent.filters.tags?.length > 0) {
      q.tags = { $in: intent.filters.tags };
    }

    if (intent.filters.priceRange?.length === 2) {
      q.price = {
        $gte: intent.filters.priceRange[0],
        $lte: intent.filters.priceRange[1]
      };
    }

    const products = await Product.find(q)
      .sort({ popularity: -1 })
      .limit(intent.limit || 20);

    res.json({ success: true, products });

  } catch (err) {
    console.log("❌ filter error:", err.message);
    res.status(500).json({ success: false });
  }
});

export default router;




// import express from "express";
// import Product from "../../models/Product.js";

// const router = express.Router();

// router.post("/", async (req, res) => {
//   try {
//     const intent = req.body; // AI JSON

//     const q = {};

//     // category filter
//     if (intent.filters.categories.length > 0) {
//       q.category = { $in: intent.filters.categories };
//     }

//     // tags filter
//     if (intent.filters.tags.length > 0) {
//       q.tags = { $in: intent.filters.tags };
//     }

//     // price filter
//     if (intent.filters.priceRange.length === 2) {
//       q.price = {
//         $gte: intent.filters.priceRange[0],
//         $lte: intent.filters.priceRange[1],
//       };
//     }

//     const products = await Product.find(q)
//       .sort({ popularity: -1 })
//       .limit(intent.limit || 10);

//     res.json({ success: true, products });

//   } catch (err) {
//     console.log("❌ Filter error:", err);
//     res.status(500).json({ success: false });
//   }
// });

// export default router;
