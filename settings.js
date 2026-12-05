module.exports = {
    // รับค่า Port จาก Render.com อัตโนมัติ (หรือใช้ 1880 หากรันทดสอบในเครื่อง)
    uiPort: process.env.PORT || 1880,
    uiHost: "0.0.0.0",

    // เก็บไฟล์ตั้งค่าและ Flow ไว้ในโฟลเดอร์หลักของโปรเจกต์
    userDir: "./",
    flowFile: "flows.json",
    flowFilePretty: true,

    // กำหนดคีย์เข้ารหัสป้องกันข้อความแจ้งเตือนใน Log ของ Render
    credentialSecret: process.env.NODE_RED_CREDENTIAL_SECRET || "solar-nodered-secret-2026",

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
