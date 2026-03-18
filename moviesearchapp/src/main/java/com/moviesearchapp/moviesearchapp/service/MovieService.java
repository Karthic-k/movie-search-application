package com.moviesearchapp.moviesearchapp.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

    @Service
    public class MovieService {

        @Value("${omdb.api.key}")
        private String apiKey;

        private final String BASE_URL = "http://www.omdbapi.com/";

        public String searchMovies(String name) {
            RestTemplate restTemplate = new RestTemplate();
            String url = BASE_URL + "?apikey=" + apiKey + "&s=" + name;

            return restTemplate.getForObject(url, String.class);
        }

        public String getMovieDetails(String imdbId) {
            RestTemplate restTemplate = new RestTemplate();
            String url = BASE_URL + "?apikey=" + apiKey + "&i=" + imdbId;

            return restTemplate.getForObject(url, String.class);
        }
    }
