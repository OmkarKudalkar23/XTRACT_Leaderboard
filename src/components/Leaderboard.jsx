function Leaderboard(){
    const leftTeams = [
        { name: "TEAM 1", score: 199 },
        { name: "TEAM 2", score: 150 },
        { name: "TEAM 3", score: 133 },
        { name: "TEAM 4", score: 121 },
        { name: "TEAM 5", score: 100 },
        { name: "TEAM 6", score: 67 },
        { name: "TEAM 7", score: 52 },
        { name: "TEAM 8", score: 41 }
    ];

    const rightTeams = [
        "TEAM 1",
        "TEAM 2",
        "TEAM 3"
    ];

    return(
        <div className="w-full h-full overflow-hidden">
            <style>{`
                .left-teams-container {
                    position: absolute;
                    left: 26%;
                    top: 25%;
                    width: 23%;
                }

                .right-teams-container {
                    position: absolute;
                    left: 60%;
                    top: 25%;
                    width: 22%;
                }

                .team-list {
                    display: flex;
                    flex-direction: column;
                    gap: clamp(2vh, 2.5vh, 3.5vh);
                }

                .team-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }

                .team-name {
                    font-family: serif;
                    font-weight: bold;
                    letter-spacing: 0.05em;
                    text-decoration: underline;
                    color: #1A0F08;
                    text-decoration-color: #1A0F08;
                    text-decoration-thickness: 2px;
                    font-size: clamp(0.85rem, 1.6vw, 1.4rem);
                    min-width: 100px;
                    display: inline-block;
                }

                .team-score {
                    font-family: serif;
                    font-weight: bold;
                    color: #8B0000;
                    text-shadow: 1px 1px 2px rgba(0,0,0,0.4);
                    font-size: clamp(0.85rem, 1.6vw, 1.4rem);
                }

                .cross-icon {
                    width: auto;
                    filter: drop-shadow(2px 2px 3px rgba(0,0,0,0.5));
                    height: clamp(1.2rem, 2.5vw, 2.2rem);
                }

                /* Mobile devices */
                @media (max-width: 640px) {
                    .left-teams-container {
                        left: 10%;
                        top: 15%;
                        width: 80%;
                    }

                    .right-teams-container {
                        left: 10%;
                        top: 55%;
                        width: 80%;
                    }

                    .team-name {
                        font-size: 0.9rem;
                        min-width: 80px;
                    }

                    .team-score {
                        font-size: 0.9rem;
                    }

                    .cross-icon {
                        height: 1.3rem;
                    }

                    .team-list {
                        gap: 1.5vh;
                    }
                }

                /* Tablets */
                @media (min-width: 641px) and (max-width: 1024px) {
                    .left-teams-container {
                        left: 15%;
                        top: 20%;
                        width: 32%;
                    }

                    .right-teams-container {
                        left: 53%;
                        top: 20%;
                        width: 32%;
                    }

                    .team-name {
                        font-size: 1.6rem;
                        min-width: 120px;
                    }

                    .team-score {
                        font-size: 1.6rem;
                    }

                    .cross-icon {
                        height: 2.8rem;
                    }

                    .team-list {
                        gap: 3vh;
                    }
                }

                /* Large tablets and small desktops */
                @media (min-width: 1025px) and (max-width: 1440px) {
                    .left-teams-container {
                        left: 22%;
                        top: 22%;
                        width: 26%;
                    }

                    .right-teams-container {
                        left: 57%;
                        top: 22%;
                        width: 25%;
                    }

                    .team-name {
                        font-size: 1.5rem;
                        min-width: 110px;
                    }

                    .team-score {
                        font-size: 1.5rem;
                    }

                    .cross-icon {
                        height: 2.5rem;
                    }
                }

                /* Large desktops and smartboards */
                @media (min-width: 1441px) and (max-width: 2559px) {
                    .left-teams-container {
                        left: 26%;
                        top: 25%;
                        width: 23%;
                    }

                    .right-teams-container {
                        left: 60%;
                        top: 25%;
                        width: 22%;
                    }

                    .team-name {
                        font-size: 1.8rem;
                        min-width: 140px;
                    }

                    .team-score {
                        font-size: 1.8rem;
                    }

                    .cross-icon {
                        height: 3rem;
                    }

                    .team-list {
                        gap: 3.5vh;
                    }
                }

                /* 2K displays (2560px - 3199px) */
                @media (min-width: 2560px) and (max-width: 3199px) {
                    .left-teams-container {
                        left: 26%;
                        top: 25%;
                        width: 23%;
                    }

                    .right-teams-container {
                        left: 60%;
                        top: 25%;
                        width: 22%;
                    }

                    .team-name {
                        font-size: 2.4rem;
                        min-width: 180px;
                        text-decoration-thickness: 3px;
                    }

                    .team-score {
                        font-size: 2.4rem;
                    }

                    .cross-icon {
                        height: 4rem;
                    }

                    .team-list {
                        gap: 4vh;
                    }
                }

                /* 4K displays and ultra-wide (3200px - 3839px) */
                @media (min-width: 3200px) and (max-width: 3839px) {
                    .left-teams-container {
                        left: 26%;
                        top: 25%;
                        width: 23%;
                    }

                    .right-teams-container {
                        left: 60%;
                        top: 25%;
                        width: 22%;
                    }

                    .team-name {
                        font-size: 2.8rem;
                        min-width: 220px;
                        text-decoration-thickness: 4px;
                    }

                    .team-score {
                        font-size: 2.8rem;
                    }

                    .cross-icon {
                        height: 4.5rem;
                    }

                    .team-list {
                        gap: 4.5vh;
                    }
                }

                /* 4K UHD (3840x2160 - 5119px) */
                @media (min-width: 3840px) and (max-width: 5119px) {
                    .left-teams-container {
                        left: 26%;
                        top: 25%;
                        width: 23%;
                    }

                    .right-teams-container {
                        left: 60%;
                        top: 25%;
                        width: 22%;
                    }

                    .team-name {
                        font-size: 3.2rem;
                        min-width: 260px;
                        text-decoration-thickness: 5px;
                    }

                    .team-score {
                        font-size: 3.2rem;
                        text-shadow: 2px 2px 4px rgba(0,0,0,0.4);
                    }

                    .cross-icon {
                        height: 5.5rem;
                        filter: drop-shadow(3px 3px 5px rgba(0,0,0,0.5));
                    }

                    .team-list {
                        gap: 5vh;
                    }
                }

                /* 5K displays (5120x2880) and larger */
                @media (min-width: 5120px) {
                    .left-teams-container {
                        left: 26%;
                        top: 25%;
                        width: 23%;
                    }

                    .right-teams-container {
                        left: 60%;
                        top: 25%;
                        width: 22%;
                    }

                    .team-name {
                        font-size: 4.2rem;
                        min-width: 340px;
                        text-decoration-thickness: 6px;
                        letter-spacing: 0.08em;
                    }

                    .team-score {
                        font-size: 4.2rem;
                        text-shadow: 3px 3px 6px rgba(0,0,0,0.5);
                    }

                    .cross-icon {
                        height: 7rem;
                        filter: drop-shadow(4px 4px 6px rgba(0,0,0,0.6));
                    }

                    .team-list {
                        gap: 5.5vh;
                    }
                }
            `}</style>

            <div className="relative overflow-hidden min-w-screen h-screen">
                {/* Background */}
                <div>
                    <img src="\assets\images\unnamed 30.jpg" className="min-w-screen h-screen absolute" alt="background"></img>
                </div>
                
                {/* Decorative elements */}
                <div>
                    <img src="\assets\images\blood.png" className="absolute w-[20vw] h-[30vh] left-[66%] top-[2%]" alt="blood"></img>
                </div>
                <div>
                    <img src="\assets\images\spiderweb.png" className="absolute w-[16vw] h-[18vh] opacity-70 left-[20%] top-[6%]" alt="spiderweb"></img>
                </div>
                <div>
                    <img src="\assets\images\props.png" className="absolute w-[25vw] h-[33vh] left-[3%] top-[60%]" alt="props"></img>
                </div>
                <div>
                    <img src="\assets\images\skull.png" className="absolute w-[20vw] h-[40vh] left-[80%] top-[60%]" alt="skull"></img>
                </div>
                <div>
                    <img src="\assets\images\prop2.png" className="absolute h-[60vh] w-[5vw] left-[1%]" alt="prop2"></img>
                </div>
                <div>
                    <img src="\assets\images\prop3.png" className="absolute h-[60vh] w-[8vw] left-[90%]" alt="prop3"></img>
                </div>

                {/* Left Page - Most Active Manifestations */}
                <div className="left-teams-container">
                    <div className="team-list">
                        {leftTeams.map((team, index) => (
                            <div key={index} className="team-item">
                                <span className="team-name">
                                    {team.name}
                                </span>
                                <span className="team-score">
                                    {team.score}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Page - Severed Connections */}
                <div className="right-teams-container">
                    <div className="team-list">
                        {rightTeams.map((team, index) => (
                            <div key={index} className="team-item">
                                <span className="team-name">
                                    {team}
                                </span>
                                <img 
                                    src="\assets\images\invertedcross.png" 
                                    alt="inverted cross" 
                                    className="cross-icon"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Leaderboard