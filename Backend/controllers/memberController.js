const Member = require("../models/memberModel");
console.log("Member model functions:", Object.keys(Member));
// ======================
// Get All Members
// ======================
const getMembers = (req, res) => {

    Member.getAllMembers((err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch members"
            });
        }

        res.status(200).json({
            success: true,
            members: result
        });

    });
};


// ======================
// Get Member By ID
// ======================
const getMember = (req, res) => {

    const { id } = req.params;

    Member.getMemberById(id, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch member"
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Member not found"
            });
        }

        res.status(200).json({
            success: true,
            member: result[0]
        });

    });
};


// ======================
// Create Member
// ======================
const createMember = (req, res) => {

    const {
        full_name,
        gender,
        age,
        phone,
        email,
        room_number,
        address,
        joining_date,
        status
    } = req.body;

    if (!full_name || !gender || !age || !phone || !room_number) {
        return res.status(400).json({
            success: false,
            message: "Required fields are missing"
        });
    }

    const member = {
        full_name,
        gender,
        age,
        phone,
        email,
        room_number,
        address,
        joining_date,
        status: status || "Active"
    };

    Member.createMember(member, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to create member"
            });
        }

        res.status(201).json({
            success: true,
            message: "Member created successfully",
            member_id: result.insertId
        });

    });
};


// ======================
// Update Member
// ======================
const updateMember = (req, res) => {

    const { id } = req.params;

    const {
        full_name,
        gender,
        age,
        phone,
        email,
        room_number,
        address,
        joining_date,
        status
    } = req.body;

    if (!full_name || !gender || !age || !phone || !room_number) {
        return res.status(400).json({
            success: false,
            message: "Required fields are missing"
        });
    }

    const member = {
        full_name,
        gender,
        age,
        phone,
        email,
        room_number,
        address,
        joining_date,
        status
    };

    Member.updateMember(id, member, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to update member"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Member updated successfully"
        });

    });
};


// ======================
// Delete Member
// ======================
const deleteMember = (req, res) => {

    const { id } = req.params;

    Member.deleteMember(id, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to delete member"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Member deleted successfully"
        });

    });
};


module.exports = {
    getMembers,
    getMember,
    createMember,
    updateMember,
    deleteMember
};