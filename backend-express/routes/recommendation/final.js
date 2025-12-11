import express from "express";
import Cart from "../../models/Cart.js";
import Wishlist from "../../models/Wishlist.js";
import Product from "../../models/Product.js";
import { getRecommendationIntent } from "../../ai/aiAgent.js";

const router = express.Router();

router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ user: userId }).populate("products.product");
    const wishlist = await Wishlist.findOne({ user: userId }).populate("products");

    const userData = {
      cart: cart?.products || [],
      wishlist: wishlist?.products || []
    };

    const aiIntent = await getRecommendationIntent(userData);

    const q = {};

    if (aiIntent.filters?.categories?.length > 0) {
      q.category = { $in: aiIntent.filters.categories };
    }

    if (aiIntent.filters?.tags?.length > 0) {
      q.tags = { $in: aiIntent.filters.tags };
    }

    if (aiIntent.filters?.priceRange?.length === 2) {
      q.price = {
        $gte: aiIntent.filters.priceRange[0],
        $lte: aiIntent.filters.priceRange[1]
      };
    }

    const products = await Product.find(q)
      .sort({ popularity: -1 })
      .limit(aiIntent.limit || 20);

    res.json({
      success: true,
      ai: aiIntent,
      products
    });

  } catch (err) {
    console.log("❌ final recommendation error:", err.message);
    res.status(500).json({ success: false });
  }
});

export default router;




// import express from "express";
// import Cart from "../../models/Cart.js";
// import Wishlist from "../../models/Wishlist.js";
// import Product from "../../models/Product.js";
// import { getRecommendationIntent } from "../../ai/aiAgent.js";

// const router = express.Router();

// router.get("/", async (req, res) => {
//   try {
//     const userId = "6914610c744f2810d9056a21";

//     // 1️⃣ Fetch cart + wishlist
//     const cart = await Cart.findOne({ user: userId })
//       .populate("products.product");

//     const wishlist = await Wishlist.findOne({ user: userId })
//       .populate("products.product");

//     const userData = {
//       cart: cart?.products || [],
//       wishlist: wishlist?.products || []
//     };

//     console.log("📦 USER DATA → AI:", userData);

//     // 2️⃣ AI agent call
//     const aiIntent = await getRecommendationIntent(userData);
//     console.log("🤖 AI Intent:", aiIntent);

//     // 3️⃣ Build Mongo filter
//     const q = {};

//     if (aiIntent.filters.categories?.length > 0) {
//       q.category = { $in: aiIntent.filters.categories };
//     }

//     if (aiIntent.filters.tags?.length > 0) {
//       q.tags = { $in: aiIntent.filters.tags };
//     }

//     if (aiIntent.filters.priceRange?.length === 2) {
//       q.price = {
//         $gte: aiIntent.filters.priceRange[0],
//         $lte: aiIntent.filters.priceRange[1]
//       };
//     }

//     // 4️⃣ Fetch recommended products
//     const products = await Product.find(q)
//       .sort({ popularity: -1 })
//       .limit(aiIntent.limit || 10);

//     res.json({
//       success: true,
//       ai: aiIntent,
//       products
//     });

//   } catch (err) {
//     console.log("❌ final recommendation error:", err.message);
//     res.status(500).json({ success: false });
//   }
// });

// export default router;
