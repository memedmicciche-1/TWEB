package com.example.demo.Player;

import jakarta.persistence.Id;

public class PlayerDTO {
    @Id
    private long player_id;
    private String name;
    private Integer current_club_id;
    private String country_of_citizenship;
    private String image_url;
    private Float market_value_in_eur;

    public PlayerDTO(long player_id, String name, Integer current_club_id, String country_of_citizenship, String image_url, Float highest_market_value_in_eur) {
        this.player_id = player_id;
        this.name = name;
        this.current_club_id = current_club_id;
        this.country_of_citizenship = country_of_citizenship;
        this.image_url = image_url;
        this.market_value_in_eur = highest_market_value_in_eur;
    }

    public long getPlayer_id() {
        return player_id;
    }

    public void setPlayer_id(long player_id) {
        this.player_id = player_id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getCurrent_club_id() {
        return current_club_id;
    }

    public void setCurrent_club_id(Integer current_club_id) {
        this.current_club_id = current_club_id;
    }

    public String getCountry_of_citizenship() {
        return country_of_citizenship;
    }

    public void setCountry_of_citizenship(String country_of_citizenship) {
        this.country_of_citizenship = country_of_citizenship;
    }

    public String getImage_url() {
        return image_url;
    }

    public void setImage_url(String image_url) {
        this.image_url = image_url;
    }

    public Float getMarket_value_in_eur() {
        return market_value_in_eur;
    }

    public void setMarket_value_in_eur(Float highest_market_value_in_eur) {
        this.market_value_in_eur = highest_market_value_in_eur;
    }
}

