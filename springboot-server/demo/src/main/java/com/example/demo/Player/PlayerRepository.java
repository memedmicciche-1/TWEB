package com.example.demo.Player;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
public interface PlayerRepository extends JpaRepository<Player, Long> {
    Optional<Player> findByName(String name);

    @Query("SELECT p FROM Player p WHERE UPPER(p.name) LIKE CONCAT('%', UPPER(:name), '%') ORDER BY p.name ASC")
    Page<Player> findPlayersByNameIgnoreCaseContaining(@Param("name") String name, Pageable pageable);

    @Query("SELECT p FROM Player p WHERE p.current_club_id = :currentClubId")
    List<Player> findPlayersByCurrentClubId(@Param("currentClubId") Integer currentClubId);

    //    @Query("SELECT p.name, p.highest_market_value_in_eur, p.player_id FROM Player p ORDER BY p.highest_market_value_in_eur desc LIMIT 10")
    @Query("SELECT p FROM Player p  WHERE p.market_value_in_eur IS NOT NULL " +
            "ORDER BY p.market_value_in_eur desc LIMIT 8")
    List<Player> getHighestValuedPlayers();

    @Query("SELECT p FROM Player p " +
            "WHERE p.current_club_domestic_competition_id = :competitionId ORDER BY p.name ASC")
    List<Player> findByDomesticCompetitionId(String competitionId);

    @Query("SELECT p " +
            "FROM Player p " +
            "WHERE (upper(p.name) LIKE CONCAT('%', upper(:search), '%') OR :search IS NULL) " +
            "AND (:country IS NULL OR p.country_of_citizenship = :country) " +
            "AND (:competitionId IS NULL OR p.player_id IN :playerIds)" +
            "ORDER BY p.name ASC")
    List<Player> filterPlayers(@Param("search") String search,
                               @Param("country") String country,
                               @Param("competitionId") String competitionId,
                               Set<Long> playerIds,
                               Pageable pageable);

}