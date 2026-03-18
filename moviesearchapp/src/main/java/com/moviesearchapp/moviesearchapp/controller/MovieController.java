package com.moviesearchapp.moviesearchapp.controller;

import com.moviesearchapp.moviesearchapp.service.MovieService;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;

@RestController
    @RequestMapping("/movies")
@CrossOrigin(origins = "http://localhost:5173") // for frontend
    public class MovieController {

        private final MovieService movieService;

        public MovieController(MovieService movieService) {
            this.movieService = movieService;
        }

        // GET /movies?name=batman
        @GetMapping
        public String searchMovies(@RequestParam String name) {
            return movieService.searchMovies(name);
        }

        // GET /movies/{id}
        @GetMapping("/{id}")
        public String getMovieDetails(@PathVariable String id) {
            return movieService.getMovieDetails(id);
        }
    }
