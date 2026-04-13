package com.example.demo.Competition;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.repository.query.Param;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * REST controller for managing competitions.
 */
@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/competitions")
public class CompetitionController {
    private final CompetitionService competitionService;

    /**
     * Constructor to inject CompetitionService.
     *
     * @param competitionService the service for managing competitions.
     */
    @Autowired
    public CompetitionController(CompetitionService competitionService) {
        this.competitionService = competitionService;
    }

    /**
     * Inserts a new competition.
     *
     * @param competition the competition to insert.
     * @return the created competition.
     */
    @PostMapping("/insert")
    public ResponseEntity<Competition> insertCompetition(@RequestBody Competition competition) {
        Competition savedCompetition = competitionService.saveCompetition(competition);
        return new ResponseEntity<>(savedCompetition, HttpStatus.CREATED);
    }

    /**
     * Deletes a competition by its ID.
     *
     * @param competition_id the ID of the competition to delete.
     * @return a response indicating the outcome.
     */
    @DeleteMapping("/delete/{competition_id}")
    public ResponseEntity<String> deleteCompetition(@PathVariable String competition_id) {
        Optional<Competition> competition = competitionService.findCompetitionByName(competition_id);
        if (competition.isPresent()) {
            competitionService.deleteCompetitionCompetition_id(competition_id);
            return new ResponseEntity<>("Competition deleted successfully", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Competition not found", HttpStatus.NOT_FOUND);
        }
    }

    /**
     * Finds a competition by its name.
     *
     * @param name the name of the competition.
     * @return the found competition or a not found status.
     */
    @GetMapping("/findByName")
    public ResponseEntity<Competition> findCompetitionByName(@RequestParam String name) {
        Optional<Competition> competition = competitionService.findCompetitionByName(name);
        return competition.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Finds a competition by its ID.
     *
     * @param competitionId the ID of the competition.
     * @return the found competition or a not found status.
     */
    @GetMapping("/findByCompetitionId")
    public ResponseEntity<Competition> findCompetitionByCompetitionId(@RequestParam String competitionId) {
        Optional<Competition> competition = competitionService.findCompetitionByCompetitionId(competitionId);
        return competition.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Finds the name of a competition by its ID.
     *
     * @param id the ID of the competition.
     * @return the competition name or a not found status.
     */
    @GetMapping("/findNameById")
    public ResponseEntity<String> findCompetitionNameByCompetitionId(@RequestParam String id) {
        Optional<String> competition = competitionService.findCompetitionNameByCompetitionId(id);
        return competition.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Gets all competitions.
     *
     * @return the list of all competitions.
     */
    @GetMapping("/all")
    public List<Competition> getAllCompetitions() {
        return competitionService.getCompetitions();
    }

    @Autowired
    private CompetitionRepository competitionRepository;

    /**
     * Gets all competition names.
     *
     * @return the list of competition names.
     */
    @GetMapping("/names")
    public List<String> getAllCompetitionNames() {
        return competitionRepository.findAll().stream()
                .map(Competition::getName).sorted().collect(Collectors.toList());
    }

    /**
     * Gets distinct country names of competitions.
     *
     * @return the list of distinct country names.
     */
    @GetMapping("/distinct-countries")
    public List<String> getDistinctCountryNames() {
        return competitionRepository.findDistinctCountryNames();
    }

    /**
     * Finds competition names by country.
     *
     * @param countryName the name of the country.
     * @return the list of competition names.
     */
    @GetMapping("/findByNation")
    public List<String> findByNation(@Param("countryName") String countryName) {
        return competitionService.findCompetitionNamesByCountryName(countryName);
    }

    /**
     * Gets competition IDs by country name.
     *
     * @param countryName the name of the country.
     * @return the list of competition IDs.
     */
    @GetMapping("/competitions/ids-by-country")
    public List<String> getCompetitionIdsByCountry(@RequestParam("country") String countryName) {
        return competitionService.getCompetitionIdsByCountry(countryName);
    }

    /**
     * Finds competition ID by name and optional country code.
     *
     * @param name        the name of the competition.
     * @param countryName the optional country name.
     * @return the competition ID or a not found status.
     */
    @GetMapping("/findCompetitionIdByNameOnlyCode")
    public ResponseEntity<String> findCompetitionIdByNameOnlyCode(@RequestParam String name,
                                                                  @RequestParam(required = false) String countryName) {
        Optional<String> competitionIdCode = competitionService.findCompetitionIdCodeByName(name, countryName);
        return competitionIdCode.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    /**
     * Finds competitions by domestic competition ID.
     *
     * @param competitionId the ID of the domestic competition.
     * @return the list of competitions.
     */
    @GetMapping("/findByDomesticCompetitionId")
    public List<Competition> findByDomesticCompetitionId(@RequestParam("competitionId") String competitionId) {
        return competitionService.findByDomesticCompetitionId(competitionId);
    }
}
