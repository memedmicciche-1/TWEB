package com.example.demo.PlayerValuation;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PlayerValuationService {
    private final PlayerValutationRepository playerValuationRepository;

    @Autowired
    public PlayerValuationService(PlayerValutationRepository playerValuationRepository) {
        this.playerValuationRepository = playerValuationRepository;
    }


    public PlayerValuation savePlayerValuation(PlayerValuation playerValuation) {
        return playerValuationRepository.save(playerValuation);
    }

    public void deletePlayerValuationById(Long id) {
        playerValuationRepository.deleteById(id);
    }

    public Optional<PlayerValuation> findPlayerValuationById(Long id) {
        return playerValuationRepository.findById(id);
    }

    public List<PlayerValuation> findAllPlayerValuationsById(Long id) {
        return playerValuationRepository.findByPlayerId(id);
    }

    public List<PlayerValuation> getPlayerValuations() {
        return playerValuationRepository.findAll();
    }

}

