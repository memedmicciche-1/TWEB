package com.example.demo.PlayerValuation;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlayerValutationRepository extends JpaRepository<PlayerValuation, Long> {
//     Optional<PlayerValuation> findByName(long playerId);

    List<PlayerValuation> findByPlayerId(Long playerId);  // Add this method

}


