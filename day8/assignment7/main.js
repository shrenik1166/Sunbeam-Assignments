const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')

const app = express()
app.use(express.json())

// ==========================================
// 1. Users Management (table: users)
// ==========================================

app.get("/users", async (req, res) => {
    const sql = "SELECT * FROM users"
    const [rows] = await db.execute(sql)
    res.json(rows)
})

app.get("/users/:userid", async (req, res) => {
    const sql = "SELECT * FROM users WHERE user_id=?"
    const [rows] = await db.execute(sql, [req.params.userid])
    if (rows[0])
        res.json(rows[0])
    else
        res.json(null)
})

app.get("/users/email/:email", async (req, res) => {
    const sql = "SELECT * FROM users WHERE email=?"
    const [rows] = await db.execute(sql, [req.params.email])
    if (rows[0])
        res.json(rows[0])
    else
        res.json(null)
})

app.post("/users", async (req, res) => {
    const sql = "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)"
    const { name, email, password, phone, designation, role } = req.body
    const [result] = await db.execute(sql, [name, email, password, phone, designation, role])
    if (result.affectedRows === 1)
        res.json({ insertId: result.insertId, message: "User Saved" })
    else
        res.json("User Not Saved")
})

app.put("/users/:userid", async (req, res) => {
    const sql = "UPDATE users SET name=?, phone=?, designation=? WHERE user_id=?"
    const { name, phone, designation } = req.body
    const [result] = await db.execute(sql, [name, phone, designation, req.params.userid])
    if (result.affectedRows === 1)
        res.json("User Updated")
    else
        res.json("User Not Updated")
})

app.patch("/users/:userid/changestatus/:status", async (req, res) => {
    const sql = "UPDATE users SET status=? WHERE user_id=?"
    const [result] = await db.execute(sql, [req.params.status, req.params.userid])
    if (result.affectedRows === 1)
        res.json("User Status Updated")
    else
        res.json("User Status Not Updated")
})

app.delete("/users/:userid", async (req, res) => {
    const sql = "DELETE FROM users WHERE user_id=?"
    const [result] = await db.execute(sql, [req.params.userid])
    if (result.affectedRows === 1)
        res.json("User Deleted")
    else
        res.json("User Not Deleted")
})

// ==========================================
// 2. Courses Management (table: courses)
// ==========================================

app.get("/courses", async (req, res) => {
    const sql = "SELECT * FROM courses"
    const [rows] = await db.execute(sql)
    res.json(rows)
})

app.get("/courses/:courseid", async (req, res) => {
    const sql = "SELECT * FROM courses WHERE course_id=?"
    const [rows] = await db.execute(sql, [req.params.courseid])
    if (rows[0])
        res.json(rows[0])
    else
        res.json(null)
})

app.get("/courses/status/:status", async (req, res) => {
    const sql = "SELECT * FROM courses WHERE status=?"
    const [rows] = await db.execute(sql, [req.params.status])
    res.json(rows)
})

app.post("/courses", async (req, res) => {
    const sql = "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)"
    const { courseName, description, startDate, endDate, totalPlannedHours } = req.body
    const [result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours])
    if (result.affectedRows === 1)
        res.json({ insertId: result.insertId, message: "Course Saved" })
    else
        res.json("Course Not Saved")
})

app.put("/courses/:courseid", async (req, res) => {
    const sql = "UPDATE courses SET course_name=?, description=?, start_date=?, end_date=?, total_planned_hours=? WHERE course_id=?"
    const { courseName, description, startDate, endDate, totalPlannedHours } = req.body
    const [result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, req.params.courseid])
    if (result.affectedRows === 1)
        res.json("Course Updated")
    else
        res.json("Course Not Updated")
})

app.patch("/courses/:courseid/changestatus/:status", async (req, res) => {
    const sql = "UPDATE courses SET status=? WHERE course_id=?"
    const [result] = await db.execute(sql, [req.params.status, req.params.courseid])
    if (result.affectedRows === 1)
        res.json("Course Status Updated")
    else
        res.json("Course Status Not Updated")
})

app.delete("/courses/:courseid", async (req, res) => {
    const sql = "DELETE FROM courses WHERE course_id=?"
    const [result] = await db.execute(sql, [req.params.courseid])
    if (result.affectedRows === 1)
        res.json("Course Deleted")
    else
        res.json("Course Not Deleted")
})

// ==========================================
// 3. Modules Management (table: modules)
// ==========================================

app.get("/modules", async (req, res) => {
    const sql = "SELECT * FROM modules"
    const [rows] = await db.execute(sql)
    res.json(rows)
})

app.get("/modules/:moduleid", async (req, res) => {
    const sql = "SELECT * FROM modules WHERE module_id=?"
    const [rows] = await db.execute(sql, [req.params.moduleid])
    if (rows[0])
        res.json(rows[0])
    else
        res.json(null)
})

app.get("/modules/course/:courseid", async (req, res) => {
    const sql = "SELECT * FROM modules WHERE course_id=?"
    const [rows] = await db.execute(sql, [req.params.courseid])
    res.json(rows)
})

app.post("/modules", async (req, res) => {
    const sql = "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)"
    const { courseId, moduleName, description, plannedHours } = req.body
    const [result] = await db.execute(sql, [courseId, moduleName, description, plannedHours])
    if (result.affectedRows === 1)
        res.json({ insertId: result.insertId, message: "Module Saved" })
    else
        res.json("Module Not Saved")
})

app.put("/modules/:moduleid", async (req, res) => {
    const sql = "UPDATE modules SET module_name=?, description=?, planned_hours=? WHERE module_id=?"
    const { moduleName, description, plannedHours } = req.body
    const [result] = await db.execute(sql, [moduleName, description, plannedHours, req.params.moduleid])
    if (result.affectedRows === 1)
        res.json("Module Updated")
    else
        res.json("Module Not Updated")
})

app.patch("/modules/:moduleid/changestatus/:status", async (req, res) => {
    const sql = "UPDATE modules SET status=? WHERE module_id=?"
    const [result] = await db.execute(sql, [req.params.status, req.params.moduleid])
    if (result.affectedRows === 1)
        res.json("Module Status Updated")
    else
        res.json("Module Status Not Updated")
})

app.delete("/modules/:moduleid", async (req, res) => {
    const sql = "DELETE FROM modules WHERE module_id=?"
    const [result] = await db.execute(sql, [req.params.moduleid])
    if (result.affectedRows === 1)
        res.json("Module Deleted")
    else
        res.json("Module Not Deleted")
})

app.listen(process.env.PORT, (err) => {
    console.log(`server started at port ${process.env.PORT}`)
})