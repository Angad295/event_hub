import { use, useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";
import SelectedState from "../components/SelectedState.jsx";
import SummaryStats from "../components/SummaryStats.jsx";
import moba from "../assets/moba.png";
import bgmi from "../assets/bgmi.jpg";
import ff from "../assets/ff.jpg";
import cod from "../assets/cod.jpg";
import valo from "../assets/valo.jpg";
import cl from "../assets/cl.jpg";
import coc from "../assets/coc.jpg";
import ShowCreate from "../components/showCreate.jsx";

export default function Esports() {
  const [selectedGame, setSelectedGame] = useState({});
  const [rotation, setRotation] = useState(0);
  const isInertia = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoRotate, setIsAutoRotate] = useState(false);
  const velocity = useRef(0);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const normalizeGameName = (name) => {
    return name.toLowerCase().trim().replace(/\s+/g, " "); // collapse multiple spaces
  };

  // NOTE: 'games' actually stores EVENTS
  const [games, setGames] = useState(() => {
    const saved = localStorage.getItem("events");
    return saved
      ? JSON.parse(saved)
      : [
          {
            name: "bgmi",
            eventName: "BGMI Squad Championship",
            score: 240,
            multiplayer: true,
            image: bgmi,
            players: 42,
            totalSlots: 75,
            time: "6:00 PM - 9:00 PM",
            organizer: "Esports Club",
            status: "Live",
          },
          {
            name: "free fire",
            eventName: "Free Fire Knockout",
            score: 180,
            multiplayer: true,
            image: ff,
            players: 40,
            totalSlots: 50,
            time: "4:00 PM - 7:00 PM",
            organizer: "Gaming Society",
            status: "Upcoming",
          },
          {
            name: "cod",
            eventName: "COD Multiplayer Arena",
            score: 310,
            multiplayer: true,
            image: cod,
            players: 45,
            totalSlots: 50,
            time: "8:00 PM - 11:00 PM",
            organizer: "Tech Fest Team",
            status: "Live",
          },
          {
            name: "valorant",
            eventName: "Valorant Showdown",
            score: 270,
            multiplayer: true,
            image: valo,
            players: 10,
            totalSlots: 30,
            time: "7:00 PM - 10:00 PM",
            organizer: "Gaming Hub",
            status: "Upcoming",
          },
          {
            name: "clash royale",
            eventName: "Clash Royale Tournament",
            score: 220,
            multiplayer: true,
            image: cl,
            players: 8,
            totalSlots: 12,
            time: "5:00 PM - 8:00 PM",
            organizer: "Clash Masters",
            status: "Live",
          },
          {
            name: "coc",
            eventName: "COC Clan Wars",
            score: 350,
            multiplayer: true,
            image: coc,
            players: 20,
            totalSlots: 25,
            time: "9:00 PM - 12:00 AM",
            organizer: "COC Champions League",
            status: "Upcoming",
          },
          {
            name: "moba",
            eventName: "Moba Mayhem",
            score: 290,
            multiplayer: true,
            image: moba,
            players: 12,
            totalSlots: 20,
            time: "6:00 PM - 9:00 PM",
            organizer: "Moba Masters",
            status: "Live",
          },
        ];
  });

  const uniqueGames = Array.from(
    new Map(
      games.map((event) => [
        event.name, // already normalized
        {
          name: event.name,
          image: event.image,
        },
      ]),
    ).values(),
  );

  const selectedEvents = selectedGame
    ? games.filter((event) => event.name === selectedGame)
    : [];

  const gameImages = {
    bgmi: bgmi,
    "free fire": ff,
    cod: cod,
    valorant: valo,
    "clash royale": cl,
    coc: coc,
    moba: moba,
  };

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(games));
  }, [games]);

  const handleCreateEvent = (newEvent) => {
    const normalizedName = normalizeGameName(newEvent.name);

    setGames((prev) => [
      ...prev,
      {
        ...newEvent,
        name: normalizedName, //  ALWAYS normalized
        score: 0,
        players: 0,
        image: gameImages[normalizedName] || bgmi,
      },
    ]);

    setShowCreateModal(false);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;

      const speed = e.movementX * 0.3;
      velocity.current = speed;
      setRotation((prev) => prev + speed);
    };

    const handleMouseUp = () => {
      if (!isDragging) return; //  prevents click-triggered inertia

      setIsDragging(false);
      startInertia();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const startInertia = () => {
    if (Math.abs(velocity.current) < 0.01) return;

    isInertia.current = true;
    let currentVelocity = velocity.current;
    const friction = 0.95;

    const animate = () => {
      if (!isInertia.current) return;

      currentVelocity *= friction;

      if (Math.abs(currentVelocity) < 0.01) {
        isInertia.current = false;
        velocity.current = 0;
        return;
      }

      setRotation((prev) => prev + currentVelocity);
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  };

  return (
    <div>
      <SummaryStats games={games} setShowCreateModal={setShowCreateModal} />

      <div className="banner">
        <button
          onClick={() => setIsAutoRotate((prev) => !prev)}
          className="px-4 py-2 rounded-lg border font-semibold"
        >
          {isAutoRotate ? "Resume Rotation" : "Pause Rotation"}
        </button>

        <div
          className={`slider ${isDragging ? "dragging" : ""} ${isAutoRotate ? "auto-rotate" : ""}`}
          style={{ "--quantity": uniqueGames.length }}
        >
          <div
            className="inner-slider"
            style={{ "--rotate": `${rotation}deg` }}
            onMouseDown={(e) => {
              if (e.button !== 0) return;

              isInertia.current = false; //  cancel old inertia
              velocity.current = 0;
              setIsDragging(true);
            }}
          >
            {uniqueGames.map((game, index) => (
              <div
                key={game.name}
                className="item"
                style={{ "--position": index + 1 }}
                onClick={() => setSelectedGame(game.name)}
              >
                <img
                  src={game.image}
                  alt={game.name}
                  className="cursor-pointer"
                  draggable="false"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <SelectedState gameName={selectedGame} events={selectedEvents} />
      {showCreateModal && (
        <ShowCreate
          open={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateEvent}
        />
      )}
    </div>
  );
}
