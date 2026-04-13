package com.example.demo.Competition;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CompetitionRepository extends JpaRepository<Competition, String> {
    // Aggiungi qui i tuoi metodi di query personalizzati, se necessario
    Optional<Competition> findByName(String name);
    @Query("SELECT c.competition_id FROM Competition c WHERE c.name = :name AND (:countryName IS NULL OR c.country_name = :countryName)")
    Optional<String> findCompetitionCodeByNameAndCountry(@Param("name") String name, @Param("countryName") String countryName);

    @Query("SELECT c FROM Competition c WHERE c.competition_id = :competitionId")
    Optional<Competition> findByCompetitionId(@Param("competitionId") String competitionId);

    @Query("SELECT c.name FROM Competition c WHERE c.country_name = :countryName OR :countryName IS NULL ORDER BY c.name ASC")
    List<String> findCompetitionNamesByCountry_name(@Param("countryName") String countryName);

    @Query("SELECT DISTINCT  c.country_name FROM Competition c WHERE c.country_name IS NOT NULL ORDER BY c.country_name ASC")
    List<String> findDistinctCountryNames();
    @Query("SELECT c.competition_id FROM Competition c WHERE c.country_name = :countryName")
    List<String> findCompetitionIdsByCountry(@Param("countryName") String countryName);

    @Query("SELECT c FROM Competition c WHERE c.domestic_league_code = :competitionId")
    List<Competition> findByDomesticCompetitionId(@Param("competitionId") String competitionId);

    @Query("SELECT c.name FROM Competition c WHERE c.competition_id = :competitionId")
    Optional<String> findNameByCompetitionId(String competitionId);
}

