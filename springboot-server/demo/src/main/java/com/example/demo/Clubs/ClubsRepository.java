package com.example.demo.Clubs;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClubsRepository extends JpaRepository<Clubs, Long> {

    @Query("SELECT c FROM Clubs c WHERE UPPER(c.name) LIKE CONCAT('%', UPPER(:name), '%') ORDER BY c.name ASC")
    Page<Clubs> findClubsByNameIgnoreCaseContaining(@Param("name") String name, Pageable pageable);

    Optional<Clubs> findByNameIgnoreCaseContaining(String name);

    @Query("SELECT c FROM Clubs c WHERE c.domestic_competition_id = :competitionId ORDER BY c.name ASC")
    List<Clubs> findByDomesticCompetitionId(@Param("competitionId") String competitionId);

    @Query("SELECT c FROM Clubs c ORDER BY c.net_transfer_record DESC LIMIT 8")
    List<Clubs> getHighestValuedClubs();


    @Query("SELECT c " +
            "FROM Clubs c JOIN Competition co ON (c.domestic_competition_id = co.competition_id) " +
            "WHERE (upper(c.name) LIKE CONCAT('%', upper(:search), '%') OR :search IS NULL) " +
            "AND (:country IS NULL OR co.country_name = :country )  " +
            "ORDER BY c.name ASC")
    List<Clubs> filterClubs(@Param("search") String search,
                            @Param("country") String country,
                            Pageable pageable);

    @Query("SELECT c.name FROM Clubs c WHERE c.club_id = :id AND c.club_id IS NOT NULL")
    Optional<String> findClubNameById(Long id);
}
