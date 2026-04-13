package com.example.demo.Player;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.repository.query.Param;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * REST controller for managing players.
 */
@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/player")
public class PlayerController {
    private final PlayerService playerService;

    /**
     * Constructor to inject PlayerService.
     *
     * @param playerService the service for managing players.
     */
    @Autowired
    public PlayerController(PlayerService playerService) {
        this.playerService = playerService;
    }

    /**
     * Inserts a new player.
     *
     * @param player the player to insert.
     * @return the created player.
     */
    @PostMapping("/insert")
    public ResponseEntity<Player> insertPlayer(@RequestBody Player player) {
        Player savedPlayer = playerService.savePlayer(player);
        return new ResponseEntity<>(savedPlayer, HttpStatus.CREATED);
    }

    /**
     * Deletes a player by ID.
     *
     * @param id the ID of the player to delete.
     * @return a response indicating the outcome.
     */
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deletePlayer(@PathVariable Long id) {
        Optional<Player> player = playerService.findPlayerById(id);
        if (player.isPresent()) {
            playerService.deletePlayerById(id);
            return new ResponseEntity<>("Player deleted successfully", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Player not found", HttpStatus.NOT_FOUND);
        }
    }

    /**
     * Finds a player by name.
     *
     * @param name the name of the player.
     * @return the found player or a not found status.
     */
    @GetMapping("/findByName")
    public ResponseEntity<Player> findPlayerByName(@RequestParam String name) {
        Optional<Player> player = playerService.findPlayerByName(name);
        System.out.println(player);

        return player.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Finds players by name, ignoring case.
     *
     * @param name the name to search for.
     * @return the list of matching players.
     */
    @GetMapping("/findByNameIgnoreCase")
    public ResponseEntity<List<Player>> findClubByName(@RequestParam String name) {
        List<Player> data = playerService.findPlayersByNameIgnoreCaseContaining(name);
        return ResponseEntity.ok(data);
    }

    /**
     * Finds a player by ID.
     *
     * @param id the ID of the player.
     * @return the found player or a not found status.
     */
    @GetMapping("/findById")
    public ResponseEntity<Player> findPlayerById(@RequestParam long id) {
        Optional<Player> player = playerService.findPlayerById(id);

        return player.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Gets all players.
     *
     * @return the list of all players.
     */
    @GetMapping("/all")
    public List<Player> getAllPlayers() {
        return playerService.getPlayers();
    }

    /**
     * Fetches players with lazy loading.
     *
     * @param offset the offset to start fetching from.
     * @param limit  the maximum number of players to fetch.
     * @return the list of players.
     */
    @GetMapping("/lazyLoading")
    public ResponseEntity<List<Player>> fetchData(@RequestParam int offset, @RequestParam(defaultValue = "10") int limit) {
        List<Player> data = playerService.getLazyPlayers(offset, limit);
        return ResponseEntity.ok(data);
    }

    /**
     * Gets paginated list of players.
     *
     * @param page the page number.
     * @param size the size of the page.
     * @return the page of players.
     */
    @GetMapping("/paginated")
    public Page<Player> getEntities(@RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size) {
        return playerService.getPaginatedPlayers(page, size);
    }

    /**
     * Gets players by current club ID.
     *
     * @param currentClubId the current club ID.
     * @return the list of players.
     */
    @GetMapping("/by-current-club-id")
    public ResponseEntity<List<Player>> getPlayersByCurrentClubId(@RequestParam Integer currentClubId) {
        List<Player> players = playerService.findPlayersByCurrentClubId(currentClubId);
        return new ResponseEntity<>(players, HttpStatus.OK);
    }

    /**
     * Finds a player's name by ID.
     *
     * @param player_id the ID of the player.
     * @return the player's name or a not found status.
     */
    @GetMapping("/findById_Name/{player_id}")
    public ResponseEntity<String> findPlayerNameById(@PathVariable long player_id) {
        Optional<Player> player = playerService.findPlayerById(player_id);
        return player.map(p -> new ResponseEntity<>(p.getName(), HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>("Player not found", HttpStatus.NOT_FOUND));
    }

    /**
     * Gets the highest valued players.
     *
     * @return the list of highest valued players.
     */
    @GetMapping("/getHighestValuedPlayers")
    public ResponseEntity<List<PlayerDTO>> getHighestValuedPlayers() {
        List<PlayerDTO> players = playerService.getHighestValuedPlayersById()
                .stream()
                .map(p -> new PlayerDTO(p.getPlayer_id(), p.getName(), p.getCurrent_club_id(), p.getCountry_of_citizenship(), p.getImage_url(), p.getMarket_value_in_eur()))
                .collect(Collectors.toList());
        return new ResponseEntity<>(players, HttpStatus.OK);
    }

    /**
     * Finds players by domestic competition ID.
     *
     * @param competitionId the competition ID.
     * @return the list of players.
     */
    @GetMapping("/findByDomesticCompetitionId")
    public List<Player> findByDomesticCompetitionId(@RequestParam("competitionId") String competitionId) {
        return playerService.findByDomesticCompetitionId(competitionId);
    }

    /**
     * Filters players based on search criteria.
     *
     * @param offset        the offset to start fetching from.
     * @param limit         the maximum number of players to fetch.
     * @param search        the search term.
     * @param country       the country filter.
     * @param competitionId the competition ID filter.
     * @return the list of filtered players.
     */
    @GetMapping("/filter")
    public List<PlayerDTO> findPlayers(@RequestParam int offset, @RequestParam(defaultValue = "12") int limit,
                                       @Param("search") String search,
                                       @Param("country") String country,
                                       @Param("competitionId") String competitionId) {
        List<Player> players = playerService.filterPlayers(search, country, competitionId, offset, limit);
        return players.stream()
                .map(p -> new PlayerDTO(p.getPlayer_id(), p.getName(), p.getCurrent_club_id(), p.getCountry_of_citizenship(), p.getImage_url(), p.getMarket_value_in_eur()))
                .collect(Collectors.toList());
    }
}
