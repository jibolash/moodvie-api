import OpenAI from "openai";

export type UserMoodInput = {
  textInput: string;
};

export const suggestMovies = async (input: UserMoodInput): Promise<any> => {
  const { textInput } = input;

  const completion = await openai.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `Suggest 5 movies that match this plot: ${textInput}. I want the response as an array in  json format. Each array item will have the following structure. Do not style the json using syntax like triple backticks and do not include line breaks
    {
        movieTitle: “The movie title will go here”,
        releaseYear: “The year the movie was released of the movie will go here”,
    },`,
      },
    ],
    model: "gpt-4o",
  });

  return completion.choices[0].message.content;
};

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
