const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'My API',
        description: 'Description'
    },
    host: 'localhost:3001',
    definitions: {
        Appearance: {
            properties: {
                appearance_id: { type: "string", example: "12345", required: true, unique: true },
                game_id: { type: "integer", example: 123, required: true },
                player_id: { type: "integer", example: 456, required: true },
                player_club_id: { type: "integer", example: 789, required: true },
                player_current_club_id: { type: "integer", example: 101, required: true },
                date: { type: "string", format: "date-time", example: "2023-01-01T00:00:00Z", required: true },
                player_name: { type: "string", example: "John Doe", required: true },
                competition_id: { type: "string", example: "COMP123", required: true },
                yellow_cards: { type: "integer", example: 0, default: 0 },
                red_cards: { type: "integer", example: 0, default: 0 },
                goals: { type: "integer", example: 1, default: 0 },
                assists: { type: "integer", example: 1, default: 0 },
                minutes_played: { type: "integer", example: 90, required: true }
            }
        },
        ClubGame: {
            type: "object",
            properties: {
                game_id: { type: "integer", example: 123, required: true },
                club_id: { type: "integer", example: 456, required: true },
                own_goals: { type: "integer", example: 2 },
                own_position: { type: "integer", example: 1 },
                own_manager_name: { type: "string", example: "Manager Name" },
                opponent_id: { type: "integer", example: 789, required: true },
                opponent_goals: { type: "integer", example: 1 },
                opponent_position: { type: "integer", example: 2 },
                opponent_manager_name: { type: "string", example: "Opponent Manager Name" },
                hosting: { type: "string", example: "home" },
                is_win: { type: "integer", example: 1 }
            }
        },
        GameEvent: {
            type: "object",
            properties: {
                game_event_id: { type: "string", example: "EVENT123", required: true },
                date: { type: "string", format: "date-time", example: "2023-01-01T00:00:00Z" },
                game_id: { type: "integer", example: 123 },
                minute: { type: "integer", example: 45 },
                type: { type: "string", example: "goal" },
                club_id: { type: "integer", example: 456 },
                player_id: { type: "integer", example: 789, required: true },
                description: { type: "string", example: "Goal scored by player" },
                player_in_id: { type: "integer", example: 101 },
                player_assist_id: { type: "integer", example: 102 }
            }
        },
        GameLineup: {
            type: "object",
            properties: {
                game_id: { type: "integer", example: 123, required: true },
                club_id: { type: "integer", example: 456, required: true },
                type: { type: "string", example: "starting", required: true },
                number: { type: "integer", example: 10, required: true },
                player_id: { type: "integer", example: 789, required: true },
                player_name: { type: "string", example: "John Doe", required: true },
                team_captain: { type: "boolean", example: false, default: false },
                position: { type: "string", example: "forward", required: true }
            }
        },
        Game: {
            type: "object",
            properties: {
                game_id: { type: "integer", example: 123, required: true },
                competition_id: { type: "string", example: "COMP123", required: true },
                season: { type: "integer", example: 2023 },
                round: { type: "string", example: "final" },
                date: { type: "string", format: "date-time", example: "2023-01-01T00:00:00Z" },
                home_club_id: { type: "integer", example: 456, required: true },
                away_club_id: { type: "integer", example: 789, required: true },
                home_club_goals: { type: "integer", example: 2 },
                away_club_goals: { type: "integer", example: 1 },
                home_club_position: { type: "integer", example: 1 },
                away_club_position: { type: "integer", example: 2 },
                home_club_manager_name: { type: "string", example: "Manager Name" },
                away_club_manager_name: { type: "string", example: "Opponent Manager Name" },
                stadium: { type: "string", example: "Stadium Name" },
                attendance: { type: "integer", example: 50000 },
                referee: { type: "string", example: "Referee Name" },
                url: { type: "string", example: "http://example.com" },
                home_club_formation: { type: "string", example: "4-4-2" },
                away_club_formation: { type: "string", example: "4-3-3" },
                home_club_name: { type: "string", example: "Home Club" },
                away_club_name: { type: "string", example: "Away Club" },
                aggregate: { type: "string", example: "3-2" },
                competition_type: { type: "string", example: "league" }
            }
        }
    }
};



const outputFile = './swagger-output.json';


swaggerAutogen(outputFile, ['app.js'], doc);