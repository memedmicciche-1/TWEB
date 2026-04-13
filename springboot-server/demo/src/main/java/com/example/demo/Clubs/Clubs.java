package com.example.demo.Clubs;

import jakarta.persistence.*;

@Entity
@Table
public class Clubs {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long club_id;

    private String club_code;
    private String name;
    private String domestic_competition_id;
    private int squad_size;
    private double average_age;
    private int foreigners_number;
    private double foreigners_percentage;
    private double national_team_players;
    private String stadium_name;
    private int stadium_seats;
    private double net_transfer_record;
    private int last_season;
    private String url;




    public Clubs() {
        // Default constructor required by JPA
    }

    public Clubs(Long club_id, String club_code, String name, String domestic_competition_id, int squad_size, double average_age, int foreigners_number, double foreigners_percentage, double national_team_players, String stadium_name, int stadium_seats, double net_transfer_record, int last_season, String url) {
        this.club_id = club_id;
        this.club_code = club_code;
        this.name = name;
        this.domestic_competition_id = domestic_competition_id;
        this.squad_size = squad_size;
        this.average_age = average_age;
        this.foreigners_number = foreigners_number;
        this.foreigners_percentage = foreigners_percentage;
        this.national_team_players = national_team_players;
        this.stadium_name = stadium_name;
        this.stadium_seats = stadium_seats;
        this.net_transfer_record = net_transfer_record;
        this.last_season = last_season;
        this.url = url;
    }

    // Getters and Setters



    public long getClub_id() {
        return club_id;
    }

    public String getClub_code() {
        return club_code;
    }

    public String getName() {
        return name;
    }

    public String getDomestic_competition_id() {
        return domestic_competition_id;
    }

    public int getSquad_size() {
        return squad_size;
    }

    public double getAverage_age() {
        return average_age;
    }

    public int getForeigners_number() {
        return foreigners_number;
    }

    public double getForeigners_percentage() {
        return foreigners_percentage;
    }

    public double getNational_team_players() {
        return national_team_players;
    }

    public String getStadium_name() {
        return stadium_name;
    }

    public int getStadium_seats() {
        return stadium_seats;
    }

    public double getNet_transfer_record() {
        return net_transfer_record;
    }

    public int getLast_season() {
        return last_season;
    }

    public String getUrl() {
        return url;
    }

    public Clubs(long club_id,
                 String club_code,
                 String name,
                 String domestic_competition_id,
                 int squad_size,
                 double average_age,
                 int foreigners_number,
                 double foreigners_percentage,
                 double national_team_players,
                 String stadium_name,
                 int stadium_seats,
                 double net_transfer_record,
                 int last_season, String url) {
        this.club_id = club_id;
        this.club_code = club_code;
        this.name = name;
        this.domestic_competition_id = domestic_competition_id;
        this.squad_size = squad_size;
        this.average_age = average_age;
        this.foreigners_number = foreigners_number;
        this.foreigners_percentage = foreigners_percentage;
        this.national_team_players = national_team_players;
        this.stadium_name = stadium_name;
        this.stadium_seats = stadium_seats;
        this.net_transfer_record = net_transfer_record;
        this.last_season = last_season;
        this.url = url;
    }

    public String findAll() {
        return name;
    }
// Getters and Setters
}