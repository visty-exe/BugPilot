
import express,{Application} from "express"
import cors from "cors"
const app: Application= express()

app.use(cors({
    origin: "http://localhost:5173"
}))

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "BugPilot API is running!",
  });
});

export default app