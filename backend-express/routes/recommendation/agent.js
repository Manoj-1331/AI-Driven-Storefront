import express from "express";
import { getRecommendationIntent } from "../../ai/aiAgent.js";
import Cart from "../../models/Cart.js";
import Wishlist from "../../models/Wishlist.js";

const router = express.Router();

router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ user: userId }).populate("products.product");
    const wishlist = await Wishlist.findOne({ user: userId }).populate("products.product");

    const userData = {
      cart: cart?.products || [],
      wishlist: wishlist?.products || [],
    };

    const aiResult = await getRecommendationIntent(userData);

    res.json({ success: true, ai: aiResult });

  } catch (err) {
    console.log("❌ AGENT ERROR:", err.message);
    res.status(500).json({ success: false });
  }
});

export default router;



// import express from "express";
// import { getRecommendationIntent } from "../../ai/aiAgent.js"; 
// import Cart from "../../models/Cart.js";
// import Wishlist from "../../models/Wishlist.js";

// const router = express.Router();

// router.get("/", async (req, res) => {
//   try {
//     const userId = "6914610c744f2810d9056a1f";

//     const cart = await Cart.findOne({ user: userId })
//       .populate("products.product");

//     const wishlist = await Wishlist.findOne({ user: userId })
//       .populate("products.product");

//     const userData = {
//       cart: cart?.products || [],
//       wishlist: wishlist?.products || [],
//     };

//     console.log("🟦 USER DATA GOING TO AI:", userData);

//     const aiResult = await getRecommendationIntent(userData);

//     console.log("🤖 AI FINAL RESULT:", aiResult);

//     res.json({ success: true, ai: aiResult });

//   } catch (err) {
//     console.log("❌ AGENT ERROR:", err.message);
//     res.status(500).json({ success: false });
//   }
// });

// export default router;
