package com.example.demo.PlayerValuation;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * REST controller for managing player valuations.
 */
@RestController
@RequestMapping("/PlayerValuation")
public class PlayerValuationController {
    private final PlayerValuationService playerValuationService;

    /**
     * Constructor to inject PlayerValuationService.
     *
     * @param playerValuationService the service for managing player valuations.
     */
    @Autowired
    public PlayerValuationController(PlayerValuationService playerValuationService) {
        this.playerValuationService = playerValuationService;
    }

    /**
     * Inserts a new player valuation.
     *
     * @param playerValuation the player valuation to insert.
     * @return the created player valuation.
     */
    @PostMapping("/insert")
    public ResponseEntity<PlayerValuation> insertPlayerValuation(@RequestBody PlayerValuation playerValuation) {
        PlayerValuation savedPlayerValuation = playerValuationService.savePlayerValuation(playerValuation);
        return new ResponseEntity<>(savedPlayerValuation, HttpStatus.CREATED);
    }

    /**
     * Deletes a player valuation by its ID.
     *
     * @param id the ID of the player valuation to delete.
     * @return a response indicating the outcome.
     */
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deletePlayerValuation(@PathVariable Long id) {
        Optional<PlayerValuation> playerValuation = playerValuationService.findPlayerValuationById(id);
        if (playerValuation.isPresent()) {
            playerValuationService.deletePlayerValuationById(id);
            return new ResponseEntity<>("Player valuation deleted successfully", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Player valuation not found", HttpStatus.NOT_FOUND);
        }
    }

    /**
     * Gets all player valuations for a specific player by their ID.
     *
     * @param id the ID of the player.
     * @return the list of player valuations.
     */
    @GetMapping("/filterByPlayerId")
    public List<PlayerValuationDto> getPlayerValuations(@RequestParam Long id) {
        List<PlayerValuation> playerValuations = playerValuationService.findAllPlayerValuationsById(id);
        return playerValuations.stream()
                .map(valuation -> new PlayerValuationDto(valuation.getDate(), valuation.getMarketValueInEur()))
                .collect(Collectors.toList());
    }

    /**
     * Gets all player valuations.
     *
     * @return the list of all player valuations.
     */
    @GetMapping("/all")
    public List<PlayerValuation> getAllPlayerValuations() {
        return playerValuationService.getPlayerValuations();
    }
}
