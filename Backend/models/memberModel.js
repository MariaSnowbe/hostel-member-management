const db = require("../config/db");

// Get all members
const getAllMembers = (callback) => {
    const sql = "SELECT * FROM members ORDER BY id DESC";

    db.query(sql, callback);
};

// Get member by ID
const getMemberById = (id, callback) => {
    const sql = "SELECT * FROM members WHERE id = ?";

    db.query(sql, [id], callback);
};

// Create member
const createMember = (member, callback) => {
    const sql = `
        INSERT INTO members
        (full_name, gender, age, phone, email, room_number, address, joining_date, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        member.full_name,
        member.gender,
        member.age,
        member.phone,
        member.email,
        member.room_number,
        member.address,
        member.joining_date,
        member.status
    ], callback);
};

// Update member
const updateMember = (id, member, callback) => {
    const sql = `
        UPDATE members
        SET full_name = ?,
            gender = ?,
            age = ?,
            phone = ?,
            email = ?,
            room_number = ?,
            address = ?,
            joining_date = ?,
            status = ?
        WHERE id = ?
    `;

    db.query(sql, [
        member.full_name,
        member.gender,
        member.age,
        member.phone,
        member.email,
        member.room_number,
        member.address,
        member.joining_date,
        member.status,
        id
    ], callback);
};

// Delete member
const deleteMember = (id, callback) => {
    const sql = "DELETE FROM members WHERE id = ?";

    db.query(sql, [id], callback);
};

module.exports = {
    getAllMembers,
    getMemberById,
    createMember,
    updateMember,
    deleteMember
};