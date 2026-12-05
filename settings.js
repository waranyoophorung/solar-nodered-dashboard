module.exports = {
    // รับค่า Port จาก Render.com อัตโนมัติ (หรือใช้ 1880 หากรันทดสอบในเครื่อง)
    uiPort: process.env.PORT || 1880,
    uiHost: "0.0.0.0",

    // เก็บไฟล์ตั้งค่าและ Flow ไว้ในโฟลเดอร์หลักของโปรเจกต์
    userDir: "./",
    flowFile: "flows.json",
    flowFilePretty: true,

    // ปิดการเข้ารหัสไฟล์ credentials เพื่อให้โหลดค่าจาก Environment Variables บน Render ได้ทันที
    credentialSecret: false,

    // กำหนด Path ของหน้า Dashboard เป็น /ui
    ui: { path: "ui" },

    logging: {
        console: {
            level: "info",
            metrics: false,
            audit: false
        }
    }
};
