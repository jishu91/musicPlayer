
import { React, useState, useRef, useEffect } from "react";
export const useMusic = () => {

    const songs = [
        {
            id: "1",
            title: "Death Bed",
            author: "Powfu",
            url: "https://samplesongs.netlify.app/Death%20Bed.mp3",
            duration: "2:53"
        },
        {
            id: "2",
            title: "Bad Liar",
            author: "Imagine Dragons",
            url: "https://samplesongs.netlify.app/Bad%20Liar.mp3",
            duration: "4:21"
        },
        {
            id: "3",
            title: "Faded",
            author: "Alan Walker",
            url: "https://samplesongs.netlify.app/Faded.mp3",
            duration: "3:32"
        },
        {
            id: "4",
            title: "Hate Me",
            author: "Ellie Goulding",
            url: "https://samplesongs.netlify.app/Hate%20Me.mp3",
            duration: "3:08"
        },
        {
            id: "5",
            title: "Solo",
            author: "Clean Bandit",
            url: "https://samplesongs.netlify.app/Solo.mp3",
            duration: "3:43"
        },
        {
            id: "6",
            title: "Without Me",
            author: "Halsey",
            url: "https://samplesongs.netlify.app/Without%20Me.mp3",
            duration: "3:21"
        },
        // extra songs using same base as "sample songs" style
        {
            id: "7",
            title: "Interstellar",
            author: "Declan DP",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/interstellar-declan-dp.mp3",
            duration: "3:09"
        },
        {
            id: "8",
            title: "Thinking About You",
            author: "Pyrosion",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/thinking-about-you-pyrosion.mp3",
            duration: "3:12"
        },
        {
            id: "9",
            title: "Awake",
            author: "Luke Hall",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/awake-luke-hall.mp3",
            duration: "2:58"
        },
        {
            id: "10",
            title: "Reverie",
            author: "Tokiwave",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/reverie-tokiwave.mp3",
            duration: "3:40"
        },
        {
            id: "11",
            title: "Waves",
            author: "Limujii",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/waves-limujii.mp3",
            duration: "3:27"
        },
        {
            id: "12",
            title: "New Day",
            author: "Jay Someday",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/new-day-jay-someday.mp3",
            duration: "3:05"
        },
        {
            id: "13",
            title: "Vacation",
            author: "Declan DP",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/vacation-declan-dp.mp3",
            duration: "3:24"
        },
        {
            id: "14",
            title: "Friday",
            author: "LiQWYD",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/friday-liqwyd.mp3",
            duration: "3:12"
        },
        {
            id: "15",
            title: "Lagoon",
            author: "Declan DP",
            url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/lagoon-declan-dp.mp3",
            duration: "3:31"
        }
    ];


    const [isPlaying, setIsPlaying] = useState(false);
    const [currentSongIndex, setCurrentSongIndex] = useState(0);

    const currentSong = songs[currentSongIndex];
    const audioRef = useRef(new Audio());

    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.pause();
        audio.src = currentSong.url;
        audio.load();

        const playAudio = async () => {
            if (isPlaying) {
                try {
                    await audio.play();
                } catch (err) {
                    console.warn("Play interrupted:", err);
                }
            }
        };

        playAudio();
    }, [currentSongIndex]);

    // 🔹 Play / Pause control only
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.play().catch(() => { });
        } else {
            audio.pause();
        }
    }, [isPlaying]);

    // 🔹 Time updates
    useEffect(() => {
        const audio = audioRef.current;

        const updateTime = () => {
            setCurrentTime(audio.currentTime);
            setDuration(audio.duration || 0);
        };

        audio.addEventListener("timeupdate", updateTime);
        audio.addEventListener("loadedmetadata", updateTime);

        return () => {
            audio.removeEventListener("timeupdate", updateTime);
            audio.removeEventListener("loadedmetadata", updateTime);
        };
    }, []);

    const handleSongClick = (_, index) => {
        setCurrentSongIndex(index);
        setIsPlaying(true);
    };

    const togglePlay = () => setIsPlaying(p => !p);

    const playNext = () => {
        setCurrentSongIndex(p => (p + 1) % songs.length);
        setIsPlaying(true);
    };

    const playPrev = () => {
        setCurrentSongIndex(p => p === 0 ? songs.length - 1 : p - 1);
        setIsPlaying(true);
    };

    const handleSeek = (e) => {
        const rect = e.target.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const newTime = (clickX / rect.width) * duration;
        audioRef.current.currentTime = newTime;
    };

    const formatTime = (time) => {
        const m = Math.floor(time / 60);
        const s = Math.floor(time % 60);
        return `${m}:${s < 10 ? "0" : ""}${s}`;
    };

    return {
        songs,
        currentSong,
        currentSongIndex,
        isPlaying,
        audioRef,
        togglePlay,
        playNext,
        playPrev,
        handleSongClick,
        handleSeek,
        currentTime,
        duration,
        formatTime
    };
};