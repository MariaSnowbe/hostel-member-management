const express = require("express");
const router = express.Router();

const {
    getMembers,
    getMember,
    createMember,
    updateMember,
    deleteMember
} = require("../controllers/memberController");

const authMiddleware = require("../middleware/authMiddleware");

// Get all members
router.get("/", authMiddleware, getMembers);

// Get member by ID
router.get("/:id", authMiddleware, getMember);

// Add member
router.post("/", authMiddleware, createMember);

// Update member
router.put("/:id", authMiddleware, updateMember);

// Delete member
router.delete("/:id", authMiddleware, deleteMember);

router.get("/test", (req, res) => {
    res.json({
        success: true,
        message: "Member routes are working"
    });
});
module.exports = router;