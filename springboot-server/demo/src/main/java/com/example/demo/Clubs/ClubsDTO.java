package com.example.demo.Clubs;

public class ClubsDTO {
    private Long club_id;
    private String name;

    public ClubsDTO(Long club_id, String name) {
        this.club_id = club_id;
        this.name = name;
    }

    // Getters e Setters
    public long getClub_id() {
        return club_id;
    }

    public void setClub_id(Long club_id) { this.club_id = club_id; }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
