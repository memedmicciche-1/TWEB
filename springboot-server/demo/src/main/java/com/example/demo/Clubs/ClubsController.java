package com.example.demo.Clubs;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.repository.query.Param;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * REST controller for managing clubs.
 */
@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/clubs")
public class ClubsController {
    private final ClubsService clubsService;

    /**
     * Constructor to inject ClubsService.
     *
     * @param clubsService the service for managing clubs.
     */
    @Autowired
    public ClubsController(ClubsService clubsService) {
        this.clubsService = clubsService;
    }

    /**
     * Inserts a new club.
     *
     * @param club the club to insert.
     * @return the created club.
     */
    @PostMapping("/insert")
    public ResponseEntity<Clubs> insertClub(@RequestBody Clubs club) {
        Clubs savedClub = clubsService.saveClub(club);
        return new ResponseEntity<>(savedClub, HttpStatus.CREATED);
    }

    /**
     * Deletes a club by ID.
     *
     * @param id the ID of the club to delete.
     * @return a response indicating the outcome.
     */
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteClub(@PathVariable Long id) {
        Optional<Clubs> club = clubsService.findClubById(id);
        if (club.isPresent()) {
            clubsService.deleteClubById(id);
            return new ResponseEntity<>("Club deleted successfully", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Club not found", HttpStatus.NOT_FOUND);
        }
    }

    /**
     * Gets a club by ID.
     *
     * @param id the ID of the club.
     * @return the found club or a not found status.
     */
    @GetMapping("/club/{id}")
    public ResponseEntity<Clubs> getClub(@PathVariable Long id) {
        Optional<Clubs> club = clubsService.findClubById(id);
        System.out.println(club);
        return club.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Gets a club name by ID.
     *
     * @param id the ID of the club.
     * @return the club name or a not found status.
     */
    @GetMapping("/findNameById")
    public ResponseEntity<String> getClubNameById(@RequestParam Long id) {
        Optional<String> club = clubsService.findClubNameById(id);
        return club.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Finds clubs by name, ignoring case.
     *
     * @param name the name to search for.
     * @return the list of matching clubs.
     */
    @GetMapping("/findByName")
    public ResponseEntity<List<Clubs>> findClubByName(@RequestParam String name) {
        List<Clubs> data = clubsService.findClubsByNameIgnoreCaseContaining(name);
        return ResponseEntity.ok(data);
    }

    /**
     * Gets all clubs.
     *
     * @return the list of all clubs.
     */
    @GetMapping("/all")
    public List<Clubs> getAllClubs() {
        return clubsService.getClubs();
    }

    /**
     * Fetches clubs with lazy loading.
     *
     * @param offset the offset to start fetching from.
     * @param limit  the maximum number of clubs to fetch.
     * @return the list of clubs.
     */
    @GetMapping("/lazyLoading")
    public ResponseEntity<List<Clubs>> fetchData(@RequestParam int offset, @RequestParam(defaultValue = "10") int limit) {
        List<Clubs> data = clubsService.getLazyClubs(offset, limit);
        return ResponseEntity.ok(data);
    }

    /**
     * Gets a paginated list of clubs.
     *
     * @param page the page number.
     * @param size the size of the page.
     * @return the page of clubs.
     */
    @GetMapping("/paginated")
    public Page<Clubs> getEntities(@RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size) {
        return clubsService.getPaginatedClubs(page, size);
    }

    /**
     * Gets the highest valued clubs.
     *
     * @return the list of highest valued clubs.
     */
    @GetMapping("/getHighestValuedClubs")
    public ResponseEntity<List<Clubs>> getHighestValuedClubs() {
        List<Clubs> clubs = clubsService.getHighestValuedClubs();
        return new ResponseEntity<>(clubs, HttpStatus.OK);
    }

    /**
     * Finds clubs by domestic competition ID.
     *
     * @param competitionId the competition ID.
     * @return the list of clubs.
     */
    @GetMapping("/findByDomesticCompetitionId")
    public List<Clubs> findByDomesticCompetitionId(@RequestParam("competitionId") String competitionId) {
        return clubsService.findByDomesticCompetitionId(competitionId);
    }

    /**
     * Filters clubs based on search criteria.
     *
     * @param offset        the offset to start fetching from.
     * @param limit         the maximum number of clubs to fetch.
     * @param search        the search term.
     * @param country       the country filter.
     * @param competitionId the competition ID filter.
     * @return the list of filtered clubs.
     */
    @GetMapping("/filter")
    public List<Clubs> findClubs(@RequestParam int offset, @RequestParam(defaultValue = "12") int limit,
                                 @Param("search") String search,
                                 @Param("country") String country,
                                 @Param("competitionId") String competitionId) {
        return clubsService.filterClubs(search, country, competitionId, offset, limit);
    }

    /**
     * Finds club data by ID.
     *
     * @param club_id the ID of the club.
     * @return the club data or an empty result if not found.
     */
    @GetMapping("/findDataById")
    public Optional<ClubsDTO> findDataById(@RequestParam Long club_id) {
        return clubsService.findDataById(club_id);
    }

    /**
     * Checks if a club exists by ID.
     *
     * @param club_id the ID of the club.
     * @return a response indicating whether the club exists.
     */
    @GetMapping("/checkClubExists")
    public ResponseEntity<String> checkClubExists(@RequestParam Long club_id) {
        boolean exists = clubsService.clubExists(club_id);
        if (exists) {
            return ResponseEntity.ok("Club exists");
        } else {
            return ResponseEntity.ok("Club does not exist");
        }
    }
}
