package com.example.demo.Player;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Set;

import static com.example.demo.Clubs.ClubsService.getLongs;

/**
 *
 */
@Service
public class PlayerService {
    private final PlayerRepository playerRepository;
    private Set<Long> playerIds;
    private String cachedCompetition;

    @Autowired
    public PlayerService(PlayerRepository playerRepository) {
        this.playerRepository = playerRepository;
    }

    public Player savePlayer(Player player) {
        return playerRepository.save(player);
    }

    public void deletePlayerById(Long id) {
        playerRepository.deleteById(id);
    }

    public Optional<Player> findPlayerById(Long id) {
        return playerRepository.findById(id);
    }

    public Optional<Player> findPlayerByName(String name) {
        return playerRepository.findByName(name);
    }
    public List<Player> getPlayers() {
        return playerRepository.findAll();
    }

    public Page<Player> getPaginatedPlayers(int page, int size) {
        return playerRepository.findAll(PageRequest.of(page, size));
    }

    public List<Player> getLazyPlayers(int offset, int limit) {
        PageRequest pageRequest = PageRequest.of(offset / limit, limit);
        return playerRepository.findAll(pageRequest).getContent();
    }
    public List<Player> findPlayersByCurrentClubId(Integer currentClubId) {
        return playerRepository.findPlayersByCurrentClubId(currentClubId);
    }

    public List<Player> getHighestValuedPlayersById() {
        return playerRepository.getHighestValuedPlayers();
    }

    public List<Player> findByDomesticCompetitionId(String competitionId) {
        return playerRepository.findByDomesticCompetitionId(competitionId);

    }

    public List<Player> findPlayersByNameIgnoreCaseContaining(String name) {
        PageRequest pageRequest = PageRequest.of(0, 16);
        return playerRepository.findPlayersByNameIgnoreCaseContaining(name, pageRequest).getContent();
    }

    public List<Player> filterPlayers(String search, String country, String competitionId, int offset, int limit) {
        PageRequest pageRequest = PageRequest.of(offset / limit, limit);

        if (competitionId != null && offset == 0 && !competitionId.equals(cachedCompetition)) {
            playerIds = getPlayerIdsByCompetition(competitionId);
            cachedCompetition = competitionId;
        }
        return playerRepository.filterPlayers(search, country, competitionId, playerIds, pageRequest);
    }

    /**
     * @param comp_id
     * @return
     */
    public Set<Long> getPlayerIdsByCompetition(String comp_id) {
        String url = "http://localhost:3001/appearances/getPlayerIdsByCompetition/" + comp_id;
        return getLongs(comp_id, url);
    }
}
