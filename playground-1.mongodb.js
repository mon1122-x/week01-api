/* global use, db */
// รันทีเดียวจบสำหรับตรวจและเติมข้อมูล udb_lab

use('udb_lab');

// เติมข้อมูลตั้งต้นเฉพาะที่ยังไม่มี (ไม่ติด duplicate key แม้รันซ้ำ)
db.instructors.updateOne({ _id: "I01" }, { $setOnInsert: { instructor_name: "อ.สมชาย" } }, { upsert: true });
db.instructors.updateOne({ _id: "I02" }, { $setOnInsert: { instructor_name: "อ.มณี" } }, { upsert: true });
db.instructors.updateOne({ _id: "I03" }, { $setOnInsert: { instructor_name: "อ.นนท์" } }, { upsert: true });

db.courses.updateOne({ _id: "C101" }, { $setOnInsert: { course_name: "ฐานข้อมูลเบื้องต้น", instructor_id: "I02" } }, { upsert: true });
db.courses.updateOne({ _id: "C102" }, { $setOnInsert: { course_name: "การพัฒนาเว็บ", instructor_id: "I01" } }, { upsert: true });
db.courses.updateOne({ _id: "C103" }, { $setOnInsert: { course_name: "การออกแบบข้อมูล", instructor_id: "I02" } }, { upsert: true });

db.device_status.updateOne(
  { _id: "D01" },
  { $setOnInsert: { status: "online", received_at: ISODate("2026-11-25T09:00:00+07:00") } },
  { upsert: true }
);

db.announcements.updateOne(
  { _id: "N02" },
  {
    $setOnInsert: {
      title: "เปลี่ยนห้อง",
      body: "ขอให้นักศึกษาตรวจสอบห้องเรียนใหม่ก่อนเข้าชั้นเรียน",
      received_at: ISODate("2026-11-25T08:30:00+07:00")
    }
  },
  { upsert: true }
);

// สรุปผลลัพธ์สำหรับแคปส่ง
({
  database: db.getName(),
  collections: db.getCollectionNames(),
  counts: {
    instructors: db.instructors.countDocuments({}),
    courses: db.courses.countDocuments({}),
    device_status: db.device_status.countDocuments({}),
    announcements: db.announcements.countDocuments({})
  }
});