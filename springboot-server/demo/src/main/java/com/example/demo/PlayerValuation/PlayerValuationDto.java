package com.example.demo.PlayerValuation;

public class PlayerValuationDto {
    private String date;
    private int marketValueInEur;


    public PlayerValuationDto(String date, int marketValueInEur) {
        this.date = date;
        this.marketValueInEur = marketValueInEur;
    }

    public int getMarketValueInEur() {
        return marketValueInEur;
    }

    public void setMarketValueInEur(int marketValueInEur) {
        this.marketValueInEur = marketValueInEur;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }


}
