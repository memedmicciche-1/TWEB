package com.example.demo.PlayerValuation;

import jakarta.persistence.Embeddable;

import java.io.Serializable;

@Embeddable
public class PlayerValuationId implements Serializable {
    private Long playerId;
    private String date;

    public PlayerValuationId() {
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Long getPlayerId() {
        return playerId;
    }

    public void setPlayerId(Long playerId) {
        this.playerId = playerId;
    }


}
