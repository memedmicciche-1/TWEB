package com.example.demo.Competition;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CompetitionService {
    private final CompetitionRepository competitionRepository;

    @Autowired
    public CompetitionService(CompetitionRepository competitionRepository) {
        this.competitionRepository = competitionRepository;
    }

    public Competition saveCompetition(Competition competition) {
        return competitionRepository.save(competition);
    }

    public void deleteCompetitionCompetition_id(String competition_id) {
        competitionRepository.deleteById(competition_id);
    }
    
    public Optional<Competition> findCompetitionByName(String name) {
        return competitionRepository.findByName(name);
    }

    public List<Competition> getCompetitions() {
        return competitionRepository.findAll();
    }
    public List<String> findCompetitionNamesByCountryName(String countryName) {
        return competitionRepository.findCompetitionNamesByCountry_name(countryName);
    }
    public Optional<Competition> findCompetitionByCompetitionId(String competitionId) {
        return competitionRepository.findByCompetitionId(competitionId);
    }

    public List<String> getCompetitionIdsByCountry(String countryName) {
        return competitionRepository.findCompetitionIdsByCountry(countryName);
    }

    public Optional<String> findCompetitionIdCodeByName(String name, String countryName) {
        return competitionRepository.findCompetitionCodeByNameAndCountry(name, countryName);
    }

    public List<Competition> findByDomesticCompetitionId(String competitionId) {
        return competitionRepository.findByDomesticCompetitionId(competitionId);
    }


    public Optional<String> findCompetitionNameByCompetitionId(String competitionId) {
        return competitionRepository.findNameByCompetitionId(competitionId);
    }
}
