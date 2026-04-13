package com.example.demo.PlayerValuation;


import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;

@Entity
@IdClass(PlayerValuationId.class)
public class PlayerValuation {
    @Id
    private long playerId;

    private String datetime;

    @Id
    private String date;

    private String dateweek;

    private int marketValueInEur;

    private int n;

    private int currentClubId;

    private String playerClubDomesticCompetitionId;

    private int lastSeason;

    public long getPlayerId() {
        return playerId;
    }

    public void setPlayerId(long playerId) {
        this.playerId = playerId;
    }

    public int getLastSeason() {
        return lastSeason;
    }

    public void setLastSeason(int lastSeason) {
        this.lastSeason = lastSeason;
    }

    public String getDatetime() {
        return datetime;
    }

    public void setDatetime(String datetime) {
        this.datetime = datetime;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getDateweek() {
        return dateweek;
    }

    public void setDateweek(String dateweek) {
        this.dateweek = dateweek;
    }

    public int getMarketValueInEur() {
        return marketValueInEur;
    }

    public void setMarketValueInEur(int marketValueInEur) {
        this.marketValueInEur = marketValueInEur;
    }

    public int getN() {
        return n;
    }

    public void setN(int n) {
        this.n = n;
    }

    public int getCurrentClubId() {
        return currentClubId;
    }

    public void setCurrentClubId(int currentClubId) {
        this.currentClubId = currentClubId;
    }

    public String getPlayerClubDomesticCompetitionId() {
        return playerClubDomesticCompetitionId;
    }

    public void setPlayerClubDomesticCompetitionId(String playerClubDomesticCompetitionId) {
        this.playerClubDomesticCompetitionId = playerClubDomesticCompetitionId;
    }


    public PlayerValuation(long playerId, int lastSeason, String datetime, String date, String dateweek, int marketValueInEur, int n, int currentClubId, String playerClubDomesticCompetitionId) {
        this.playerId = playerId;
        this.lastSeason = lastSeason;
        this.datetime = datetime;
        this.date = date;
        this.dateweek = dateweek;
        this.marketValueInEur = marketValueInEur;
        this.n = n;
        this.currentClubId = currentClubId;
        this.playerClubDomesticCompetitionId = playerClubDomesticCompetitionId;
    }


    public PlayerValuation() {
        // Default constructor required by JPA
    }
}
