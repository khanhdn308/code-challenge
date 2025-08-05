1. Purpose
    - Store users scores
    - Allows authenticated users to retrieve top 10 scores
    - Allows authenticated users to update scores

2. Functional Requirements
    2.1 Leaderboard display
        - The system shall display the top 10 users with highest scores in the system
            + The entries shall be displayed in descending order
            + Each entries shall be consisted of username and score
        - The system shall update the leaderboard without user manually refresh
        - The system shall push changes to client without client interaction
    2.2 Update user score API
        - When an authenticated user send a 'COMPLETE ACTION' request, the system shall update the user score accordingly
        - The user score will be stored in a Redis set with userId as key
        - The user other personal information will be store in database and cached
        - After score has been successfully stored in cache, cache will sync the changes to the database using background process
        - The system shall begin calculating changes to leaderboard when user send update request
        - The system shall validate user credentials to prevent unauthorized modification

3. Non-functional Requirements
    3.1 Performance
        - The API must return in under 200ms
    3.2 Security
        - Only authenticated users can send requests
    3.3 Reliability
        - The system shall persist user score using a database
        - In case of failure, the system must be redeployed to ensure uptime
    3.4 Usability
        - The website shall be responsive across desktop and mobile devices

4. Future Improvements
    - Validate user actions internally to prevent cheating
    - Implement logging, auto-scaling
    - Allow multiple period of leaderboards like seasonal, monthly,...
    - Friends leaderboard: Allow users to see friends result and compare with theirs

5. Flowchart
    Steps
    [ Client ]
    |
    | 1. Sends API request to update score
    v
    [ Server ]
    |
    | 2. Authenticates & validates request
    | 3. Updates score in database
    v
    [ Cache ]
    |
    | 4. Confirms update
    | 5. Sync update to database using background process
    v
    [ Database ]
    |
    | 6. Store the updated score
    v
    [ Server ]
    |
    | 7. Fetch the new leaderboard from cache
    | 8. Broadcasts updated scores
    v
    [ Client ]
    |
    | 9. Show updated leaderboard

    Image
    ![Leaderboard System Flowchart](diagram.png)
    