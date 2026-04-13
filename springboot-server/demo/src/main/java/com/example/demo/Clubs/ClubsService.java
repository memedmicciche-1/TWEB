package com.example.demo.Clubs;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class ClubsService {
    private final ClubsRepository clubRepository;
    private Set<Long> clubIds;
    private String cachedCompetition;

    @Autowired
    public ClubsService(ClubsRepository clubRepository) {
        this.clubRepository = clubRepository;
    }

    public Clubs saveClub(Clubs club) {
        return clubRepository.save(club);
    }

    public void deleteClubById(Long id) {
        clubRepository.deleteById(id);
    }

    public Optional<Clubs> findClubById(Long id) {
        return clubRepository.findById(id);
    }

    public List<Clubs> findClubsByNameIgnoreCaseContaining(String name) {
        PageRequest pageRequest = PageRequest.of(0, 16);
        return clubRepository.findClubsByNameIgnoreCaseContaining(name, pageRequest).getContent();
    }

    public List<Clubs> getClubs() {
        return clubRepository.findAll();
    }

    public Page<Clubs> getPaginatedClubs(int page, int size) {
        return clubRepository.findAll(PageRequest.of(page, size));
    }

    public List<Clubs> getLazyClubs(int offset, int limit) {
        PageRequest pageRequest = PageRequest.of(offset / limit, limit);
        return clubRepository.findAll(pageRequest).getContent();
    }
    public List<Clubs> getHighestValuedClubs() {
        return clubRepository.getHighestValuedClubs();
    }
    public List<Clubs> findByDomesticCompetitionId(String competitionId) {
        return clubRepository.findByDomesticCompetitionId(competitionId);
    }

    public static Set<Long> getLongs(String comp_id, String url) {
        RestTemplate restTemplate = new RestTemplate();
        try {
            Long[] IdsArray = Objects.requireNonNull(restTemplate.getForObject(url, Long[].class));
            return new HashSet<>(Arrays.asList(IdsArray));
        } catch (Exception e) {
            System.err.println("Error fetching IDs for competition ID: " + comp_id + " - " + e.getMessage());
            return new HashSet<>();
        }
    }

    public Optional<String> findClubNameById(Long id) {
        return clubRepository.findClubNameById(id);
    }

    public List<Clubs> filterClubs(String search, String country, String competitionId, int offset, int limit) {
        PageRequest pageRequest = PageRequest.of(offset / limit, limit);

//        if (competitionId != null && offset == 0 && !competitionId.equals(cachedCompetition)) {
//            clubIds = getClubIdsByCompetition(competitionId);
//            cachedCompetition = competitionId;
//        }
//        if(competitionId == null )
//                cachedCompetition = null;
        System.out.println(clubIds);
        System.out.println(cachedCompetition);

//        return clubRepository.filterClubs(search, competitionId, country, clubIds, pageRequest);
        return clubRepository.filterClubs(search, country, pageRequest);

    }

    public Set<Long> getClubIdsByCompetition(String comp_id) {
        String url = "http://localhost:3001/games/clubsByCompetitionID/" + comp_id;
        return getLongs(comp_id, url);
    }

    public Optional<ClubsDTO> findDataById(Long club_id) {
        return clubRepository.findById(club_id).map(club -> new ClubsDTO(club.getClub_id(), club.getName()));
    }
    public boolean clubExists(Long club_id) {
        Optional<Clubs> club = clubRepository.findById(club_id);
        return club.isPresent();
    }
}

