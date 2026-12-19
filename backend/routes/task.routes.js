const router = require("express").Router();
const controller = require("../controllers/task.controller");
const upload = require("../middlewares/upload");

router.get("/", controller.getTasks);
router.get("/:id", controller.getTask);
router.get("/:id/file", controller.downloadFile);
router.post("/", upload.single("file"), controller.createTask);
router.put("/:id", upload.single("file"), controller.updateTask);
router.patch("/:id/done", controller.markTaskAsDone);
router.delete("/:id", controller.deleteTask);

module.exports = router;
