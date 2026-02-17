import { AppDataSource } from "./data-source";
import { Gamemode } from "./entity/Gamemode";
import { Question } from "./entity/Question";
import { QuestionOption } from "./entity/QuestionOption";
import { BestScores } from "./entity/BestScores";

const seedDatabase = async () => {
  try {
    await AppDataSource.initialize();

    const scoreRepo = AppDataSource.getRepository(BestScores);
    const optionRepo = AppDataSource.getRepository(QuestionOption);
    const questionRepo = AppDataSource.getRepository(Question);
    const gamemodeRepo = AppDataSource.getRepository(Gamemode);

    await scoreRepo.createQueryBuilder().delete().execute();
    await optionRepo.createQueryBuilder().delete().execute();
    await questionRepo.createQueryBuilder().delete().execute();
    await gamemodeRepo.createQueryBuilder().delete().execute();

    const mode1 = new Gamemode();
    mode1.name = "Guess the Instrument";
    mode1.difficulty = 1.5;
    mode1.photo =
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80";
    await gamemodeRepo.save(mode1);

    const q1 = new Question();
    q1.audioUrl =
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
    q1.gamemode = mode1;
    q1.correctAnsw = 0;
    await questionRepo.save(q1);

    const opt1_1 = await optionRepo.save({
      title: "Piano",
      imageUrl: "https://img.icons8.com/color/96/piano.png",
      question: q1,
    });
    const opt1_2 = await optionRepo.save({
      title: "Violin",
      imageUrl: "https://img.icons8.com/color/96/violin.png",
      question: q1,
    });
    const opt1_3 = await optionRepo.save({
      title: "Guitar",
      imageUrl: "",
      question: q1,
    });
    const opt1_4 = await optionRepo.save({
      title: "Flute",
      imageUrl: "https://img.icons8.com/color/96/flute.png",
      question: q1,
    });

    q1.correctAnsw = opt1_1.id;
    await questionRepo.save(q1);

    const q2 = new Question();
    q2.audioUrl =
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";
    q2.gamemode = mode1;
    q2.correctAnsw = 0;
    await questionRepo.save(q2);

    const opt2_1 = await optionRepo.save({ title: "Drums", question: q2 });
    const opt2_2 = await optionRepo.save({ title: "Saxophone", question: q2 });
    const opt2_3 = await optionRepo.save({
      title: "Electric Guitar",
      question: q2,
    });
    const opt2_4 = await optionRepo.save({ title: "Cello", question: q2 });

    q2.correctAnsw = opt2_3.id;
    await questionRepo.save(q2);

    const mode2 = new Gamemode();
    mode2.name = "Guess the Genre";
    mode2.difficulty = 3.0;
    mode2.photo =
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80";
    await gamemodeRepo.save(mode2);

    const q3 = new Question();
    q3.audioUrl =
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3";
    q3.gamemode = mode2;
    q3.correctAnsw = 0;
    await questionRepo.save(q3);

    const opt3_1 = await optionRepo.save({
      title: "Heavy Metal",
      question: q3,
    });
    const opt3_2 = await optionRepo.save({ title: "Pop Music", question: q3 });
    const opt3_3 = await optionRepo.save({ title: "Jazz", question: q3 });
    const opt3_4 = await optionRepo.save({ title: "Reggae", question: q3 });

    q3.correctAnsw = opt3_2.id;
    await questionRepo.save(q3);

    const q4 = new Question();
    q4.audioUrl =
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3";
    q4.gamemode = mode2;
    q4.correctAnsw = 0;
    await questionRepo.save(q4);

    const opt4_1 = await optionRepo.save({ title: "Country", question: q4 });
    const opt4_2 = await optionRepo.save({ title: "Classical", question: q4 });
    const opt4_3 = await optionRepo.save({
      title: "Techno / Electronic",
      question: q4,
    });
    const opt4_4 = await optionRepo.save({ title: "Blues", question: q4 });

    q4.correctAnsw = opt4_3.id;
    await questionRepo.save(q4);

    const mode3 = new Gamemode();
    mode3.name = "Guess the Decade";
    mode3.difficulty = 4.5;
    mode3.photo =
      "https://images.unsplash.com/photo-1586105449897-20b5efeb3233?auto=format&fit=crop&w=800&q=80";
    await gamemodeRepo.save(mode3);

    const q5 = new Question();
    q5.audioUrl =
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3";
    q5.gamemode = mode3;
    q5.correctAnsw = 0;
    await questionRepo.save(q5);

    const opt5_1 = await optionRepo.save({ title: "The 80s", question: q5 });
    const opt5_2 = await optionRepo.save({ title: "The 2020s", question: q5 });
    const opt5_3 = await optionRepo.save({ title: "The 1920s", question: q5 });
    const opt5_4 = await optionRepo.save({ title: "The 1800s", question: q5 });

    q5.correctAnsw = opt5_1.id;
    await questionRepo.save(q5);

    const q6 = new Question();
    q6.audioUrl =
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3";
    q6.gamemode = mode3;
    q6.correctAnsw = 0;
    await questionRepo.save(q6);

    const opt6_1 = await optionRepo.save({
      title: "Future / Sci-Fi",
      question: q6,
    });
    const opt6_2 = await optionRepo.save({
      title: "Classical Era",
      question: q6,
    });
    const opt6_3 = await optionRepo.save({
      title: "Early 2000s",
      question: q6,
    });
    const opt6_4 = await optionRepo.save({ title: "90s Grunge", question: q6 });

    q6.correctAnsw = opt6_2.id;
    await questionRepo.save(q6);

    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

seedDatabase();
