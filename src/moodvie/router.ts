import express from "express";
import { body, validationResult } from "express-validator";
import type { NextFunction, Request, Response } from "express";
import * as Service from "./service";

export const moodvieRouter = express.Router();
const omdbApiKey = process.env.OMDB_API_KEY;

// POST: Suggest movies
// Body: textInput
moodvieRouter.post(
  "/",
  body("textInput").isString(),
  async (request: Request, response: Response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
      return response.status(400).json({ errors: errors.array() });
    }
    try {
      const userTextInput = request.body;
      if (userTextInput.textInput.length === 0) {
        throw new Error("No text input provided");
      }
      const suggestions = await Service.suggestMovies(userTextInput);

      let promises = JSON.parse(suggestions).map(async (suggestion: any) => {
        const movieTitle = suggestion.movieTitle.replace(" ", "+");
        const releaseYear = suggestion.releaseYear;
        return await fetch(
          `http://www.omdbapi.com/?t=${movieTitle}&y=${releaseYear}&apikey=${omdbApiKey}`
        )
          .then((response) => response.json())
          .then((data) => {
            return data;
          });
      });

      //simply iterate those
      //val will be the result of the promise not the promise itself
      let moviesWithMetadata = [];
      for await (let val of promises) {
        let ans = await val;
        moviesWithMetadata.push(ans);
      }

      return response.status(201).json(moviesWithMetadata);
    } catch (error: any) {
      return response.status(500).json(error.message);
    }
  }
);
