import express from "express";
import cors from "cors";
import { AppDataSource } from "./data-source";
import { Gamemode } from "./entity/Gamemode";
import { Question } from "./entity/Question";
import { BestScores } from "./entity/BestScores";
import { User } from "./entity/User";
import { QuestionOption } from "./entity/QuestionOption";

const app = express();
app.use(cors());
app.use(express.json());

AppDataSource.initialize()
  .then(async () => {
    console.log("Database connected");

    //get all gamemodes
    app.get("/api/gamemodes", async (req, res) => {
      const gamemodeRepository = AppDataSource.getRepository(Gamemode);
      const gamemodes = await gamemodeRepository.find();
      res.json(gamemodes);
    });

    //get questions for game
    app.get("/api/game/:id", async (req, res) => {
      const gameId = parseInt(req.params.id);
      const questionRepository = AppDataSource.getRepository(Question);

      const questions = await questionRepository.find({
        where: { gamemode: { id: gameId } },
        relations: ["options"],
      });

      if (!questions.length) {
        return res
          .status(404)
          .json({ message: "No questions found for this game" });
      }

      res.json(questions);
    });

    //post score for user
    app.post("/api/score", async (req, res) => {
      const { userId, gamemodeId, score } = req.body;
      try {
        const scoreRepo = AppDataSource.getRepository(BestScores);
        const newScore = new BestScores();
        newScore.userId = userId;
        newScore.gamemodeId = gamemodeId;
        newScore.best_result = score;
        newScore.time = new Date();

        await scoreRepo.save(newScore);

        console.log(
          `Saved score: User ${userId}, Game ${gamemodeId}, Score ${score}`
        );
        res.status(200).json({ message: "Score saved successfully" });
      } catch (error) {
        console.error("Error saving score:", error);
        res.status(500).json({ message: "Error saving score" });
      }
    });

    //get 10 best scores
    app.get("/api/scores/:gamemodeId", async (req, res) => {
      const gamemodeId = parseInt(req.params.gamemodeId);
      try {
        const scoreRepo = AppDataSource.getRepository(BestScores);
        const scores = await scoreRepo.find({
          where: { gamemodeId: gamemodeId },
          relations: ["user"],
          order: { best_result: "DESC" },
          take: 10,
        });
        res.json(scores);
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error getting scores" });
      }
    });

    //post new user
    app.post("/api/register", async (req, res) => {
      const { username, email, password } = req.body;

      if (!username || !email || !password) {
        return res.status(400).json({ message: "All fields should be filled" });
      }

      try {
        const userRepo = AppDataSource.getRepository(User);
        const existingUser = await userRepo.findOneBy({ email });
        if (existingUser) {
          return res
            .status(400)
            .json({ message: "User with this email already exists" });
        }

        const newUser = new User();
        newUser.username = username;
        newUser.email = email;
        newUser.password = password;
        newUser.profileA = new Date();

        await userRepo.save(newUser);

        res.json({ message: "Registration successful!", user: newUser });
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Registration error" });
      }
    });

    //post user
    app.post("/api/login", async (req, res) => {
      const { email, password } = req.body;

      try {
        const userRepo = AppDataSource.getRepository(User);
        const user = await userRepo.findOneBy({ email });
        if (!user || user.password !== password) {
          return res.status(401).json({ message: "Invalid email or password" });
        }
        res.json(user);
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Login error" });
      }
    });

    //get history
    app.get("/api/user/:id/history", async (req, res) => {
      const userId = parseInt(req.params.id);

      try {
        const scoreRepo = AppDataSource.getRepository(BestScores);
        const history = await scoreRepo.find({
          where: { userId: userId },
          relations: ["gamemode"],
          order: { time: "DESC" },
          take: 20,
        });
        res.json(history);
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching history" });
      }
    });

    app.get("/api/admin/questions", async (req, res) => {
      const page = parseInt(req.query.page as string) || 1;
      const limit = 10;
      const skip = (page - 1) * limit;

      try {
        const questionRepo = AppDataSource.getRepository(Question);
        const [questions, total] = await questionRepo.findAndCount({
          relations: ["gamemode", "options"],
          order: { id: "DESC" },
          take: limit,
          skip: skip,
        });

        res.json({
          data: questions,
          total: total,
          page: page,
          totalPages: Math.ceil(total / limit),
        });
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching questions" });
      }
    });

    app.post("/api/admin/question", async (req, res) => {
      const { audioUrl, gamemodeId, options, correctOptionIndex } = req.body;

      try {
        const questionRepo = AppDataSource.getRepository(Question);
        const optionRepo = AppDataSource.getRepository(QuestionOption);
        const gamemodeRepo = AppDataSource.getRepository(Gamemode);
        const gamemode = await gamemodeRepo.findOneBy({ id: gamemodeId });
        if (!gamemode)
          return res.status(404).json({ message: "Gamemode not found" });

        const newQuestion = new Question();
        newQuestion.audioUrl = audioUrl;
        newQuestion.gamemode = gamemode;
        newQuestion.correctAnsw = 0;
        await questionRepo.save(newQuestion);

        const createdOptions = [];
        for (const optData of options) {
          const opt = await optionRepo.save({
            title: optData.title,
            imageUrl: optData.imageUrl,
            question: newQuestion,
          });
          createdOptions.push(opt);
        }
        newQuestion.correctAnsw = createdOptions[correctOptionIndex].id;
        await questionRepo.save(newQuestion);

        res.json({ message: "Question created", question: newQuestion });
      } catch (error) {
        console.error("Error creating question:", error);
        res.status(500).json({ message: "Error creating question" });
      }
    });
    app.delete("/api/admin/question/:id", async (req, res) => {
      const id = parseInt(req.params.id);
      try {
        const questionRepo = AppDataSource.getRepository(Question);
        const optionRepo = AppDataSource.getRepository(QuestionOption);

        await optionRepo.delete({ question: { id: id } });
        await questionRepo.delete(id);

        res.json({ message: "Deleted successfully" });
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting question" });
      }
    });
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => console.log(error));
