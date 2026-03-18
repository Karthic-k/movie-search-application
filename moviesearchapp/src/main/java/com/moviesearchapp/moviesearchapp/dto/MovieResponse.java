package com.moviesearchapp.moviesearchapp.dto;

import lombok.Data;

import java.util.List;

@Data
    public class MovieResponse {
        private List<Movie> Search;

        @Data
        public static class Movie {
            private String Title;
            private String Year;
            private String imdbID;
            private String Poster;
        }
    }
