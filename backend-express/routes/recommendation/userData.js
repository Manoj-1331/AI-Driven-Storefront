import express from "express";
import Cart from "../../models/Cart.js";
import Wishlist from "../../models/Wishlist.js";

const router = express.Router();

router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ user: userId }).populate("products.product");
    const wishlist = await Wishlist.findOne({ user: userId }).populate("products.product");

    res.json({
      success: true,
      cart: cart?.products || [],
      wishlist: wishlist?.products || []
    });

  } catch (err) {
    console.log("❌ userData error:", err.message);
    res.status(500).json({ success: false });
  }
});

export default router;

