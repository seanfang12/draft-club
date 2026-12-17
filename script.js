const roomCards = document.querySelectorAll(".room-card");
const roomStatus = document.querySelector("#room-status");
const startButton = document.querySelector("#start-draft");
const playerOneInput = document.querySelector("#player-one");
const playerTwoInput = document.querySelector("#player-two");
const homeScreen = document.querySelector(".hero");
const roomsScreen = document.querySelector(".rooms-section");
const clubHomeScreen = document.querySelector("#club-home");
const modeSelectionScreen = document.querySelector("#mode-selection");
const blindRankingScreen = document.querySelector("#blind-ranking-screen");
const gymFocusScreen = document.querySelector("#gym-focus-screen");
const foodTypeScreen = document.querySelector("#food-type-screen");
const builderScreen = document.querySelector("#builder-screen");
const builderBoardView = document.querySelector("#builder-board-view");
const musicBuilderGenreStep = document.querySelector("#music-builder-genre-step");
const musicBuilderGenreChoices = document.querySelector("#music-builder-genre-choices");
const musicBuilderLoadingScreen = document.querySelector("#music-builder-loading");
const musicBuilderGenres = document.querySelector("#music-builder-genres");
const musicBuilderStatus = document.querySelector("#music-builder-status");
const musicBuilderRetryButton = document.querySelector("#music-builder-retry");
const builderPriceBoard = document.querySelector("#builder-price-board");
const builderLineupCount = document.querySelector("#builder-lineup-count");
const builderBudgetRemaining = document.querySelector("#builder-budget-remaining");
const builderSelectionMessage = document.querySelector("#builder-selection-message");
const finishBuilderDraftButton = document.querySelector("#finish-builder-draft");
const builderResultsScreen = document.querySelector("#builder-results-screen");
const builderResultsLineup = document.querySelector("#builder-results-lineup");
const builderResultsTitle = document.querySelector("#builder-results-title");
const builderResultsTypeLabel = document.querySelector("#builder-results-type-label");
const builderResultsSpent = document.querySelector("#builder-results-spent");
const builderResultsRemaining = document.querySelector("#builder-results-remaining");
const blindRankingPlayView = document.querySelector("#blind-ranking-play-view");
const blindRankingResultsView = document.querySelector("#blind-ranking-results-view");
const blindRankingMusicGenreStep = document.querySelector("#blind-ranking-music-genre-step");
const blindRankingMusicGenreChoices = document.querySelector("#blind-ranking-music-genre-choices");
const blindRankingMusicGenres = document.querySelector("#blind-ranking-music-genres");
const blindRankingMusicLoading = document.querySelector("#blind-ranking-music-loading");
const blindRankingMusicStatus = document.querySelector("#blind-ranking-music-status");
const blindRankingMusicRetry = document.querySelector("#blind-ranking-music-retry");
const blindRankingItemName = document.querySelector("#blind-ranking-item-name");
const blindRankingProgress = document.querySelector("#blind-ranking-progress");
const blindRankingSlots = document.querySelector("#blind-ranking-slots");
const blindRankingResults = document.querySelector("#blind-ranking-results");
const blindRankingArtist = document.querySelector("#blind-ranking-artist");
const blindRankingArtwork = document.querySelector("#blind-ranking-artwork");
const foodAuctionScreen = document.querySelector("#food-auction-screen");
const foodAuctionSetup = document.querySelector("#food-auction-setup");
const foodAuctionPreview = document.querySelector("#food-auction-preview");
const foodAuctionPlayerOneInput = document.querySelector("#food-player-one");
const foodAuctionPlayerTwoInput = document.querySelector("#food-player-two");
const foodAuctionStartButton = document.querySelector("#food-auction-start");
const foodAuctionResults = document.querySelector("#food-auction-results");
const foodAuctionResultPlayers = document.querySelector("#food-auction-result-players");
const foodAuctionBidInput = document.querySelector("#food-auction-bid-input");
const foodAuctionBidButton = document.querySelector("#food-auction-bid-button");
const foodAuctionPassButton = document.querySelector("#food-auction-pass");
const foodAuctionBidError = document.querySelector("#food-auction-bid-error");
const foodAuctionMessage = document.querySelector("#food-auction-message");
const auctionScreen = document.querySelector("#auction-screen");
const modeCategoryName = document.querySelector("#mode-category-name");
const auctionModeButton = document.querySelector("#auction-mode");
const auctionModeStatus = document.querySelector("#auction-mode-status");
const auctionModeDescription = document.querySelector("#auction-mode-description");
const builderModeButton = document.querySelector("#builder-mode");
const blindRankingModeButton = document.querySelector("#blind-ranking-mode");
const builderModeStatus = document.querySelector("#builder-mode-status");
const gameView = document.querySelector("#game-view");
const resultsScreen = document.querySelector("#results-screen");
const songTitle = document.querySelector("#song-title");
const songArtist = document.querySelector("#song-artist");
const songStatus = document.querySelector("#song-status");
const retryButton = document.querySelector("#retry-song");
const albumArt = document.querySelector("#album-art");
const albumArtImage = document.querySelector("#album-art-image");
const passButton = document.querySelector("#pass-button");
const bidButton = document.querySelector("#bid-button");
const bidInput = document.querySelector("#bid-input");
const bidAmount = document.querySelector("#bid-amount");
const bidLabel = document.querySelector("#bid-label");
const bidStatus = document.querySelector("#bid-status");
const bidLimitNote = document.querySelector("#bid-limit-note");
const bidError = document.querySelector("#bid-error");
const turnText = document.querySelector("#turn-text");
const roundMessage = document.querySelector("#round-message");
const playersResults = document.querySelector("#results-players");
const savedDraftPrompt = document.querySelector("#saved-draft-prompt");
const savedDraftMessage = document.querySelector("#saved-draft-message");
const copyResultsButton = document.querySelector("#copy-results");
const copyStatus = document.querySelector("#copy-status");

const savedGameKey = "auxDraftSavedGame";
let selectedRoom = "";
let selectedCategory = "";
let activeCategoryAuction = "";
let activeGymFocus = "";
let builderBoardFocus = "";
let pendingGymMode = "";
let activeFoodType = "all";
let builderBoardFoodType = "";
let pendingFoodMode = "";
let blindRankingItems = [];
let blindRankingAssignments = [];
let blindRankingCurrentIndex = 0;
let blindRankingCategory = "";
let blindRankingGymFocus = "";
let blindRankingGenre = "";
const builderBoards = { Food: [], Gym: [], Music: [] };
const builderSelections = { Food: [], Gym: [], Music: [] };
const builderBudgets = { Food: 20, Gym: 20, Music: 20 };
let activeBuilderCategory = "";
let musicBuilderGenre = "";
let musicBuilderRequest = 0;
let musicBuilderLoading = false;
let categoryAuctionItems = [];
let categoryAuctionPlayers = [];
let categoryAuctionCurrentIndex = 0;
let categoryAuctionCurrentBid = 0;
let categoryAuctionHighBidderIndex = null;
let categoryAuctionTurnIndex = 0;
let categoryAuctionOpeningPlayerIndex = 0;
let categoryAuctionOpeningPassCount = 0;
let categoryAuctionDeclined = [false, false];
let categoryAuctionComplete = false;
let players = [];
let draftSongs = [];
let previousGameSongKeys = [];
let savedDraftToResume = null;
let currentSongIndex = 0;
let currentBid = 0;
let highBidderIndex = null;
let currentTurnIndex = 0;
let openingPlayerIndex = 0;
let openingPassCount = 0;
let declinedPlayers = [false, false];
let requestNumber = 0;
let advanceTimer;
let gameReady = false;
let roundIsResolving = false;
let artworkReady = false;

function updateStartButton() {
  startButton.disabled = Boolean(savedDraftToResume)
    || !selectedRoom
    || !playerOneInput.value.trim()
    || !playerTwoInput.value.trim();
}

roomCards.forEach((card) => {
  card.addEventListener("click", () => {
    roomCards.forEach((roomCard) => {
      roomCard.classList.remove("is-selected");
      roomCard.setAttribute("aria-pressed", "false");
    });

    card.classList.add("is-selected");
    card.setAttribute("aria-pressed", "true");
    selectedRoom = card.dataset.room;
    roomStatus.textContent = `${selectedRoom} selected`;
    updateStartButton();
  });
});

roomCards.forEach((card) => card.setAttribute("aria-pressed", "false"));
playerOneInput.addEventListener("input", updateStartButton);
playerTwoInput.addEventListener("input", updateStartButton);

function shuffleSongs(songs) {
  const shuffledSongs = songs.slice();

  for (let i = shuffledSongs.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const currentSong = shuffledSongs[i];
    shuffledSongs[i] = shuffledSongs[randomIndex];
    shuffledSongs[randomIndex] = currentSong;
  }

  return shuffledSongs;
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function getSongKey(song) {
  return `${normalizeText(song.title)}|${normalizeText(song.artist)}`;
}

function saveDraft() {
  if (!gameReady || players.length !== 2 || draftSongs.length !== 10 || currentSongIndex >= 10) return;

  const savedGame = {
    version: 1,
    room: selectedRoom,
    players,
    songs: draftSongs,
    previousGameSongKeys,
    currentSongIndex,
    currentBid,
    highBidderIndex,
    currentTurnIndex,
    openingPlayerIndex,
    openingPassCount,
    declinedPlayers,
    roundIsResolving
  };

  try {
    localStorage.setItem(savedGameKey, JSON.stringify(savedGame));
  } catch (error) {
    // The draft can still be played when browser storage is unavailable.
  }
}

function clearSavedDraft() {
  try {
    localStorage.removeItem(savedGameKey);
  } catch (error) {
    // Nothing else needs to happen if storage is unavailable.
  }

  savedDraftToResume = null;
  savedDraftPrompt.hidden = true;
}

function discardInvalidSavedDraft() {
  try {
    localStorage.removeItem(savedGameKey);
  } catch (error) {
    // Ignore storage errors while recovering from invalid saved data.
  }
}

function isSavedSong(song) {
  return Boolean(song)
    && typeof song.trackName === "string"
    && song.trackName.length > 0
    && typeof song.artistName === "string"
    && song.artistName.length > 0
    && typeof song.artworkUrl100 === "string"
    && song.artworkUrl100.length > 0;
}

function readSavedDraft() {
  try {
    const savedText = localStorage.getItem(savedGameKey);
    if (!savedText) return null;

    const savedGame = JSON.parse(savedText);
    const validGame = savedGame.version === 1
      && songPools[savedGame.room]
      && Array.isArray(savedGame.songs)
      && savedGame.songs.length === 10
      && savedGame.songs.every(isSavedSong)
      && Array.isArray(savedGame.players)
      && savedGame.players.length === 2
      && savedGame.players.every((player) => typeof player.name === "string"
        && Array.isArray(player.songs)
        && player.songs.length <= 5
        && player.songs.every(isSavedSong)
        && Number.isInteger(player.budget)
        && player.budget >= 0
        && player.budget <= 20)
      && savedGame.players[0].songs.length + savedGame.players[1].songs.length
        === savedGame.currentSongIndex + (savedGame.roundIsResolving ? 1 : 0)
      && Number.isInteger(savedGame.currentSongIndex)
      && savedGame.currentSongIndex >= 0
      && savedGame.currentSongIndex < 10
      && Number.isInteger(savedGame.currentBid)
      && savedGame.currentBid >= 0
      && (savedGame.highBidderIndex === null || savedGame.highBidderIndex === 0 || savedGame.highBidderIndex === 1)
      && (savedGame.currentBid === 0 ? savedGame.highBidderIndex === null : savedGame.highBidderIndex !== null)
      && (savedGame.currentTurnIndex === 0 || savedGame.currentTurnIndex === 1)
      && (savedGame.openingPlayerIndex === 0 || savedGame.openingPlayerIndex === 1)
      && (savedGame.openingPassCount === 0 || savedGame.openingPassCount === 1)
      && (savedGame.declinedPlayers === undefined
        || (Array.isArray(savedGame.declinedPlayers)
          && savedGame.declinedPlayers.length === 2
          && savedGame.declinedPlayers.every((declined) => typeof declined === "boolean")))
      && Array.isArray(savedGame.previousGameSongKeys)
      && savedGame.previousGameSongKeys.every((key) => typeof key === "string")
      && typeof savedGame.roundIsResolving === "boolean";

    if (!validGame) {
      discardInvalidSavedDraft();
      return null;
    }

    return savedGame;
  } catch (error) {
    discardInvalidSavedDraft();
    return null;
  }
}

function showSavedDraftPrompt() {
  savedDraftToResume = readSavedDraft();
  if (!savedDraftToResume) {
    savedDraftPrompt.hidden = true;
    return;
  }

  savedDraftMessage.textContent = `${savedDraftToResume.room} draft saved · song ${savedDraftToResume.currentSongIndex + 1} of 10`;
  savedDraftPrompt.hidden = false;
}

function resumeSavedDraft() {
  const savedGame = savedDraftToResume || readSavedDraft();
  if (!savedGame) {
    showSavedDraftPrompt();
    return;
  }

  if (advanceTimer) clearTimeout(advanceTimer);
  requestNumber += 1;
  selectedRoom = savedGame.room;
  players = savedGame.players;
  draftSongs = savedGame.songs;
  previousGameSongKeys = savedGame.previousGameSongKeys || draftSongs.map((song) =>
    getSongKey({ title: song.trackName, artist: song.artistName })
  );
  currentSongIndex = savedGame.currentSongIndex;
  currentBid = savedGame.currentBid;
  highBidderIndex = savedGame.highBidderIndex;
  currentTurnIndex = savedGame.currentTurnIndex;
  openingPlayerIndex = savedGame.openingPlayerIndex;
  openingPassCount = savedGame.openingPassCount;
  declinedPlayers = savedGame.declinedPlayers || [false, false];
  if (savedGame.declinedPlayers === undefined && openingPassCount === 1) {
    declinedPlayers[1 - savedGame.currentTurnIndex] = true;
  }
  roundIsResolving = savedGame.roundIsResolving;
  gameReady = true;
  artworkReady = false;

  roomCards.forEach((card) => {
    const isSelected = card.dataset.room === selectedRoom;
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-pressed", String(isSelected));
  });
  roomStatus.textContent = `${selectedRoom} selected`;
  playerOneInput.value = players[0].name;
  playerTwoInput.value = players[1].name;
  document.querySelector("#auction-genre").textContent = `${selectedRoom} ROOM`;
  document.querySelector("#player-one-name").textContent = players[0].name;
  document.querySelector("#player-two-name").textContent = players[1].name;

  savedDraftPrompt.hidden = true;
  savedDraftToResume = null;
  homeScreen.hidden = true;
  roomsScreen.hidden = true;
  clubHomeScreen.hidden = true;
  auctionScreen.hidden = false;
  gameView.hidden = false;
  resultsScreen.hidden = true;
  roundMessage.hidden = true;
  songStatus.hidden = true;
  retryButton.hidden = true;
  setAuctionControlsEnabled(false);
  renderPlayerLineups();
  window.scrollTo(0, 0);

  if (roundIsResolving) {
    currentSongIndex += 1;
    openingPlayerIndex = 1 - openingPlayerIndex;
    roundIsResolving = false;
    beginCurrentSong();
  } else {
    displayCurrentSong();
  }
}

function startFreshAfterSavedDraft() {
  if (savedDraftToResume) {
    selectedRoom = savedDraftToResume.room;
    previousGameSongKeys = savedDraftToResume.songs.map((song) =>
      getSongKey({ title: song.trackName, artist: song.artistName })
    );
    playerOneInput.value = savedDraftToResume.players[0].name;
    playerTwoInput.value = savedDraftToResume.players[1].name;
    roomCards.forEach((card) => {
      const isSelected = card.dataset.room === selectedRoom;
      card.classList.toggle("is-selected", isSelected);
      card.setAttribute("aria-pressed", String(isSelected));
    });
    roomStatus.textContent = `${selectedRoom} selected`;
  }

  clearSavedDraft();
  updateStartButton();
}

function getBalancedAllGenresOrder(eligibleSongs) {
  const eligibleKeys = eligibleSongs.map((song) => getSongKey(song));
  const categoryPools = shuffleSongs(allGenreCategoryPools).map((pool) =>
    shuffleSongs(pool.filter((song) => eligibleKeys.includes(getSongKey(song))))
  );
  const positions = categoryPools.map(() => 0);
  const usedKeys = [];
  const balancedOrder = [];
  let addedSong = true;

  while (addedSong) {
    addedSong = false;

    categoryPools.forEach((pool, categoryIndex) => {
      while (positions[categoryIndex] < pool.length
        && usedKeys.includes(getSongKey(pool[positions[categoryIndex]]))) {
        positions[categoryIndex] += 1;
      }

      if (positions[categoryIndex] < pool.length) {
        const song = pool[positions[categoryIndex]];
        positions[categoryIndex] += 1;
        usedKeys.push(getSongKey(song));
        balancedOrder.push(song);
        addedSong = true;
      }
    });
  }

  return balancedOrder;
}

function isCleanMatch(result, expectedSong, requireArtwork = true) {
  const blockedVersionWords = /\b(live|karaoke|tribute|remix|instrumental|cover)\b/i;
  const resultDescription = `${result.trackName || ""} ${result.collectionName || ""}`;

  return result.kind === "song"
    && normalizeText(result.trackName || "") === normalizeText(expectedSong.title)
    && normalizeText(result.artistName || "") === normalizeText(expectedSong.artist)
    && !blockedVersionWords.test(resultDescription)
    && (!requireArtwork || Boolean(result.artworkUrl100));
}

async function findSongOnItunes(expectedSong, requireArtwork = true) {
  const searchURL = new URL("https://itunes.apple.com/search");
  searchURL.search = new URLSearchParams({
    term: `${expectedSong.title} ${expectedSong.artist}`,
    country: "us",
    media: "music",
    entity: "song",
    limit: "25"
  });

  let response;
  try {
    response = await fetch(searchURL);
  } catch (error) {
    throw new Error("The music service is unavailable right now.");
  }

  if (!response.ok) {
    throw new Error("The music service is unavailable right now.");
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error("The music service is unavailable right now.");
  }

  const results = Array.isArray(data.results) ? data.results : [];
  return results.find((result) => isCleanMatch(result, expectedSong, requireArtwork)) || null;
}

async function getTenRealSongs(activeRequest) {
  const uniquePool = [];
  const poolKeys = [];

  songPools[selectedRoom].forEach((song) => {
    const key = getSongKey(song);
    if (!poolKeys.includes(key)) {
      poolKeys.push(key);
      uniquePool.push(song);
    }
  });

  const songsFromPreviousGame = uniquePool.filter((song) => previousGameSongKeys.includes(getSongKey(song)));
  const freshSongs = uniquePool.filter((song) => !previousGameSongKeys.includes(getSongKey(song)));
  let poolOrder;

  if (freshSongs.length >= 10) {
    const freshOrder = selectedRoom === "All Genres"
      ? getBalancedAllGenresOrder(freshSongs)
      : shuffleSongs(freshSongs);
    const repeatOrder = selectedRoom === "All Genres"
      ? getBalancedAllGenresOrder(songsFromPreviousGame)
      : shuffleSongs(songsFromPreviousGame);
    poolOrder = freshOrder.concat(repeatOrder);
  } else {
    poolOrder = selectedRoom === "All Genres"
      ? getBalancedAllGenresOrder(uniquePool)
      : shuffleSongs(uniquePool);
  }

  const realSongs = [];
  const usedTrackIds = [];
  const usedSongKeys = [];

  for (const poolSong of poolOrder) {
    if (activeRequest !== requestNumber) return [];
    if (realSongs.length === 10) break;

    songStatus.textContent = `Finding track ${realSongs.length + 1} of 10…`;
    songStatus.hidden = false;

    const result = await findSongOnItunes(poolSong);
    if (!result) continue;
    if (result.trackId && usedTrackIds.includes(result.trackId)) continue;
    const resultKey = getSongKey({ title: result.trackName, artist: result.artistName });
    if (usedSongKeys.includes(resultKey)) continue;

    if (result.trackId) usedTrackIds.push(result.trackId);
    usedSongKeys.push(resultKey);
    realSongs.push(result);
  }

  if (realSongs.length < 10) {
    throw new Error("We couldn't find ten matching songs in this room. Please try again.");
  }

  return realSongs;
}

function setPlayerNames(names) {
  players = names.map((name) => ({ name, budget: 20, songs: [] }));
  document.querySelector("#player-one-name").textContent = players[0].name;
  document.querySelector("#player-two-name").textContent = players[1].name;
  renderPlayerLineups();
}

function startDraft(names) {
  if (advanceTimer) clearTimeout(advanceTimer);
  clearSavedDraft();
  startButton.disabled = true;
  requestNumber += 1;
  const activeRequest = requestNumber;

  setPlayerNames(names);
  draftSongs = [];
  currentSongIndex = 0;
  currentBid = 0;
  highBidderIndex = null;
  currentTurnIndex = 0;
  openingPlayerIndex = 0;
  openingPassCount = 0;
  declinedPlayers = [false, false];
  roundIsResolving = false;
  gameReady = false;
  artworkReady = false;

  document.querySelector("#auction-genre").textContent = `${selectedRoom} ROOM`;
  gameView.hidden = false;
  resultsScreen.hidden = true;
  auctionScreen.hidden = false;
  homeScreen.hidden = true;
  roomsScreen.hidden = true;
  clubHomeScreen.hidden = true;
  songTitle.textContent = "";
  songArtist.textContent = "";
  albumArtImage.hidden = true;
  albumArtImage.removeAttribute("src");
  albumArt.classList.remove("has-artwork");
  document.querySelector("#song-progress").textContent = "1 / 10";
  roundMessage.hidden = true;
  songStatus.textContent = "Preparing your ten-song auction…";
  songStatus.hidden = false;
  retryButton.hidden = true;
  setAuctionControlsEnabled(false);
  renderPlayerLineups();
  window.scrollTo(0, 0);

  loadDraftSongs(activeRequest);
}

async function loadDraftSongs(activeRequest) {
  try {
    draftSongs = await getTenRealSongs(activeRequest);
    if (activeRequest !== requestNumber) return;

    previousGameSongKeys = draftSongs.map((song) => getSongKey({ title: song.trackName, artist: song.artistName }));
    gameReady = true;
    songStatus.hidden = true;
    beginCurrentSong();
  } catch (error) {
    if (activeRequest !== requestNumber) return;

    const message = error.message.includes("service is unavailable")
      ? "The music service is unavailable. Check your connection and try again."
      : error.message;
    showSongError(message);
  } finally {
    if (activeRequest === requestNumber) startButton.disabled = false;
  }
}

function showSongError(message) {
  artworkReady = false;
  songTitle.textContent = "";
  songArtist.textContent = "";
  albumArtImage.hidden = true;
  albumArtImage.removeAttribute("src");
  albumArt.classList.remove("has-artwork");
  songStatus.textContent = message;
  songStatus.hidden = false;
  retryButton.hidden = false;
  setAuctionControlsEnabled(false);
}

function showSong(song) {
  artworkReady = false;
  songTitle.textContent = song.trackName;
  songArtist.textContent = song.artistName;
  albumArtImage.hidden = false;
  albumArtImage.alt = `Album artwork for ${song.trackName} by ${song.artistName}`;
  albumArt.classList.add("has-artwork");
  albumArtImage.src = song.artworkUrl100.replace("100x100bb", "600x600bb");
  songStatus.hidden = true;
  retryButton.hidden = true;
}

albumArtImage.addEventListener("load", () => {
  artworkReady = true;
  songStatus.hidden = true;
  retryButton.hidden = true;
  updateAuctionScreen();
});

albumArtImage.addEventListener("error", () => {
  if (!albumArtImage.hidden) {
    showSongError("We found the song, but couldn't load its album artwork. Try again.");
  }
});

function showCurrentArtRetry() {
  if (!gameReady || currentSongIndex >= draftSongs.length) return;

  const currentSong = draftSongs[currentSongIndex];
  artworkReady = false;
  songTitle.textContent = currentSong.trackName;
  songArtist.textContent = currentSong.artistName;
  songStatus.textContent = "Trying to reload the album artwork…";
  songStatus.hidden = false;
  retryButton.hidden = true;
  albumArtImage.hidden = false;
  albumArtImage.alt = `Album artwork for ${currentSong.trackName} by ${currentSong.artistName}`;
  albumArt.classList.add("has-artwork");
  albumArtImage.src = `${currentSong.artworkUrl100}?retry=${Date.now()}`;
}

retryButton.addEventListener("click", () => {
  if (gameReady) {
    showCurrentArtRetry();
  } else {
    startDraft(players.map((player) => player.name));
  }
});

document.querySelector("#start-draft").addEventListener("click", () => {
  if (savedDraftToResume) {
    roomStatus.textContent = "Resume the saved draft or choose Start Fresh first";
    return;
  }

  if (startButton.disabled || !selectedRoom) return;
  startDraft([playerOneInput.value.trim(), playerTwoInput.value.trim()]);
});

function canPlayerRaiseBid(playerIndex) {
  const player = players[playerIndex];
  if (!player || player.songs.length >= 5 || declinedPlayers[playerIndex]) return false;

  return getMaximumBid(player) >= getMinimumBid();
}

function getMinimumBid() {
  return currentBid === 0 ? 1 : currentBid + 1;
}

function getMaximumBid(player) {
  const emptySlotsAfterWinning = 5 - (player.songs.length + 1);
  return player.budget - emptySlotsAfterWinning;
}

function updateAuctionScreen() {
  if (!gameReady || !artworkReady || roundIsResolving) {
    setAuctionControlsEnabled(false);
    return;
  }

  document.querySelector("#song-progress").textContent = `${currentSongIndex + 1} / 10`;
  bidAmount.textContent = currentBid === 0 ? "1" : String(currentBid);
  bidInput.min = String(getMinimumBid());
  bidInput.max = String(getMaximumBid(players[currentTurnIndex]));
  bidInput.value = String(getMinimumBid());
  bidLabel.textContent = "SONG PRICE";
  turnText.textContent = `Your turn, ${players[currentTurnIndex].name}!`;
  bidStatus.textContent = highBidderIndex === null
    ? "No bids yet."
    : `${players[highBidderIndex].name} is winning at $${currentBid}.`;
  bidButton.textContent = "Place Bid";
  passButton.textContent = highBidderIndex === null ? "Skip This Song" : "Let Them Have It";

  setAuctionControlsEnabled(true);
  bidButton.disabled = !canPlayerRaiseBid(currentTurnIndex);
  passButton.disabled = false;
  bidLimitNote.hidden = true;
  if (bidButton.disabled && players[currentTurnIndex].songs.length < 5) {
    const songsLeftAfterWinning = 4 - players[currentTurnIndex].songs.length;
    bidLimitNote.textContent = `Keep $${songsLeftAfterWinning} for your remaining songs.`;
    bidLimitNote.hidden = false;
  }
  roundMessage.hidden = true;
  bidError.hidden = true;
  bidError.textContent = "";
}

function setAuctionControlsEnabled(enabled) {
  passButton.disabled = !enabled;
  bidButton.disabled = !enabled;
  bidInput.disabled = !enabled;
}

function beginCurrentSong() {
  if (currentSongIndex >= draftSongs.length) {
    showResults();
    return;
  }

  roundIsResolving = false;
  currentBid = 0;
  highBidderIndex = null;
  openingPassCount = 0;
  declinedPlayers = [false, false];
  currentTurnIndex = openingPlayerIndex;
  displayCurrentSong();
}

function displayCurrentSong() {
  roundMessage.hidden = true;
  document.querySelector("#song-progress").textContent = `${currentSongIndex + 1} / 10`;
  showSong(draftSongs[currentSongIndex]);
  renderPlayerLineups();
  saveDraft();

  if (players[0].songs.length === 5) {
    awardSong(1, 1, `${players[0].name} has five songs. ${players[1].name} gets this song for $1.`);
  } else if (players[1].songs.length === 5) {
    awardSong(0, 1, `${players[1].name} has five songs. ${players[0].name} gets this song for $1.`);
  }
}

function chooseUnclaimedWinner() {
  if (players[openingPlayerIndex].songs.length < 5) return openingPlayerIndex;
  return 1 - openingPlayerIndex;
}

function awardSong(winnerIndex, price, reason = "") {
  if (roundIsResolving) return;

  const winner = players[winnerIndex];
  const song = draftSongs[currentSongIndex];
  if (!winner || winner.songs.length >= 5 || winner.budget < price) return;

  roundIsResolving = true;
  winner.budget -= price;
  winner.songs.push(song);
  renderPlayerLineups();
  roundMessage.textContent = reason || `${winner.name} wins “${song.trackName}” for $${price}.`;
  roundMessage.hidden = false;
  bidError.textContent = "";
  bidError.hidden = true;
  setAuctionControlsEnabled(false);
  saveDraft();

  advanceTimer = setTimeout(() => {
    currentSongIndex += 1;
    openingPlayerIndex = 1 - openingPlayerIndex;
    beginCurrentSong();
  }, 1100);
}

function bidOnSong() {
  if (!gameReady || !artworkReady || roundIsResolving || !canPlayerRaiseBid(currentTurnIndex)) return;

  const enteredBid = bidInput.value.trim();
  const proposedBid = Number(enteredBid);
  const minimumBid = getMinimumBid();
  const maximumBid = getMaximumBid(players[currentTurnIndex]);

  if (!/^\d+$/.test(enteredBid) || !Number.isSafeInteger(proposedBid) || proposedBid < minimumBid) {
    bidError.textContent = `Enter a whole-dollar bid of at least $${minimumBid}.`;
    bidError.hidden = false;
    return;
  }

  if (proposedBid > maximumBid) {
    bidError.textContent = `Your highest allowed bid is $${maximumBid}. Keep $${5 - (players[currentTurnIndex].songs.length + 1)} for your remaining songs.`;
    bidError.hidden = false;
    return;
  }

  bidError.hidden = true;
  bidError.textContent = "";
  currentBid = proposedBid;
  highBidderIndex = currentTurnIndex;
  currentTurnIndex = 1 - currentTurnIndex;
  openingPassCount = 0;

  if (declinedPlayers[currentTurnIndex]) {
    const winner = players[highBidderIndex];
    const song = draftSongs[currentSongIndex];
    awardSong(highBidderIndex, currentBid, `${players[currentTurnIndex].name} had already skipped. ${winner.name} wins “${song.trackName}” for $${currentBid}.`);
    return;
  }

  updateAuctionScreen();
  saveDraft();
}

function passOnSong() {
  if (!gameReady || !artworkReady || roundIsResolving) return;

  if (highBidderIndex !== null) {
    declinedPlayers[currentTurnIndex] = true;
    const winner = players[highBidderIndex];
    const song = draftSongs[currentSongIndex];
    awardSong(highBidderIndex, currentBid, `${players[currentTurnIndex].name} let it go. ${winner.name} wins “${song.trackName}” for $${currentBid}.`);
    return;
  }

  declinedPlayers[currentTurnIndex] = true;

  if (openingPassCount === 0) {
    openingPassCount = 1;
    currentTurnIndex = 1 - currentTurnIndex;
    updateAuctionScreen();
    saveDraft();
    return;
  }

  const winnerIndex = chooseUnclaimedWinner();
  const song = draftSongs[currentSongIndex];
  const winner = players[winnerIndex];
  awardSong(winnerIndex, 1, `Both skipped. ${winner.name} gets “${song.trackName}” for $1.`);
}

bidButton.addEventListener("click", bidOnSong);
bidInput.addEventListener("input", () => {
  bidError.hidden = true;
  bidError.textContent = "";
});
passButton.addEventListener("click", passOnSong);

function renderPlayerLineups() {
  if (players.length !== 2) return;

  const lineupLists = [
    document.querySelector("#player-one-lineup"),
    document.querySelector("#player-two-lineup")
  ];

  players.forEach((player, playerIndex) => {
    document.querySelector(`#player-${playerIndex === 0 ? "one" : "two"}-budget`).textContent = `$${player.budget} left · ${player.songs.length}/5 songs`;
    const slots = lineupLists[playerIndex].querySelectorAll("li");

    slots.forEach((slot, slotIndex) => {
      slot.textContent = "";

      const song = player.songs[slotIndex];
      if (!song) {
        slot.textContent = String(slotIndex + 1);
        slot.setAttribute("aria-label", `Empty lineup spot ${slotIndex + 1}`);
        return;
      }

      const artwork = document.createElement("img");
      artwork.src = song.artworkUrl100;
      artwork.alt = "";
      artwork.title = `${song.trackName} — ${song.artistName}`;
      slot.appendChild(artwork);
      slot.setAttribute("aria-label", `${song.trackName} by ${song.artistName}`);
    });
  });
}

function showResults() {
  clearSavedDraft();
  gameView.hidden = true;
  resultsScreen.hidden = false;
  playersResults.textContent = "";
  copyStatus.hidden = true;
  copyStatus.textContent = "";

  players.forEach((player) => {
    const board = document.createElement("section");
    board.className = "result-player";

    const summary = document.createElement("div");
    summary.className = "result-summary";
    const name = document.createElement("h3");
    name.textContent = player.name;
    const budget = document.createElement("p");
    budget.textContent = `$${player.budget} remaining`;
    summary.append(name, budget);

    const lineup = document.createElement("ol");
    lineup.className = "result-lineup";

    player.songs.forEach((song, songIndex) => {
      const item = document.createElement("li");
      const artwork = document.createElement("img");
      artwork.src = song.artworkUrl100;
      artwork.alt = `Album artwork for ${song.trackName} by ${song.artistName}`;
      const details = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = song.trackName;
      const artist = document.createElement("span");
      artist.textContent = song.artistName;
      const number = document.createElement("small");
      number.textContent = String(songIndex + 1).padStart(2, "0");
      details.append(title, artist);
      item.append(number, artwork, details);
      lineup.appendChild(item);
    });

    board.append(summary, lineup);
    playersResults.appendChild(board);
  });
}

async function copyResults() {
  const resultLines = [];

  players.forEach((player) => {
    resultLines.push(`${player.name} — $${player.budget} remaining`);
    player.songs.forEach((song, songIndex) => {
      resultLines.push(`${songIndex + 1}. ${song.trackName} — ${song.artistName}`);
    });
    resultLines.push("");
  });

  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      throw new Error("Clipboard access is unavailable.");
    }

    await navigator.clipboard.writeText(resultLines.join("\n").trim());
    copyStatus.textContent = "Results copied.";
  } catch (error) {
    copyStatus.textContent = "Couldn't copy results. Clipboard access may be blocked by your browser.";
  }

  copyStatus.hidden = false;
}

copyResultsButton.addEventListener("click", copyResults);

document.querySelector("#resume-saved-draft").addEventListener("click", resumeSavedDraft);
document.querySelector("#start-fresh-draft").addEventListener("click", startFreshAfterSavedDraft);

function openModeSelection(category) {
  musicBuilderRequest += 1;
  musicBuilderLoading = false;
  musicBuilderLoadingScreen.hidden = true;
  selectedCategory = category;
  modeCategoryName.textContent = category;
  const blindRankingAvailable = category === "Food" || category === "Gym" || category === "Music";
  blindRankingModeButton.hidden = !blindRankingAvailable;
  document.querySelector("#mode-selection .mode-grid").classList.toggle("has-blind-ranking", blindRankingAvailable);
  document.querySelector("#blind-ranking-mode-description").textContent = category === "Gym"
    ? "Choose a workout focus, then rank five exercises."
    : category === "Music" ? "Choose a genre, then rank five songs."
    : "Rank five foods without seeing what comes next.";

  const musicAuctionAvailable = category === "Music";
  const categoryAuctionAvailable = category === "Food" || category === "Gym";
  const builderAvailable = category === "Food" || category === "Gym" || category === "Music";
  auctionModeButton.disabled = !musicAuctionAvailable && !categoryAuctionAvailable;
  auctionModeStatus.textContent = musicAuctionAvailable || categoryAuctionAvailable ? "AVAILABLE NOW" : "COMING SOON";
  auctionModeDescription.textContent = musicAuctionAvailable
    ? "Choose a genre, then bid on songs."
    : category === "Food" ? "Set up a two-player food auction."
    : category === "Gym" ? "Set up a two-player exercise auction."
    : `${category} drafts are coming soon.`;
  builderModeButton.disabled = !builderAvailable;
  builderModeStatus.textContent = builderAvailable ? "AVAILABLE NOW" : "COMING SOON";
  document.querySelector("#builder-mode .mode-arrow").textContent = builderAvailable ? "↗" : "—";
  document.querySelector("#builder-mode-description").textContent = category === "Food"
    ? "Build a five-item food lineup for $20."
    : category === "Gym" ? "Build a five-exercise lineup for $20."
    : category === "Music" ? "Choose a genre, then build a five-song lineup for $20."
    : "The $20 Builder is coming soon.";

  clubHomeScreen.hidden = true;
  modeSelectionScreen.hidden = false;
  blindRankingScreen.hidden = true;
  gymFocusScreen.hidden = true;
  foodTypeScreen.hidden = true;
  builderScreen.hidden = true;
  builderResultsScreen.hidden = true;
  foodAuctionScreen.hidden = true;
  homeScreen.hidden = true;
  roomsScreen.hidden = true;
  auctionScreen.hidden = true;
  window.scrollTo(0, 0);
}

document.querySelectorAll(".category-card[data-category]").forEach((card) => {
  card.addEventListener("click", () => openModeSelection(card.dataset.category));
});

document.querySelector("#back-to-categories").addEventListener("click", () => {
  musicBuilderRequest += 1;
  musicBuilderLoading = false;
  musicBuilderLoadingScreen.hidden = true;
  modeSelectionScreen.hidden = true;
  blindRankingScreen.hidden = true;
  gymFocusScreen.hidden = true;
  foodTypeScreen.hidden = true;
  clubHomeScreen.hidden = false;
  window.scrollTo(0, 0);
});

auctionModeButton.addEventListener("click", () => {
  if (auctionModeButton.disabled) return;

  if (selectedCategory === "Food") {
    pendingFoodMode = "Auction";
    modeSelectionScreen.hidden = true;
    foodTypeScreen.hidden = false;
    document.querySelector('[data-food-type="all"]').click();
    window.scrollTo(0, 0);
    return;
  }

  if (selectedCategory === "Gym") {
    pendingGymMode = "Auction";
    modeSelectionScreen.hidden = true;
    gymFocusScreen.hidden = false;
    document.querySelector('[data-gym-focus="full"]').click();
    window.scrollTo(0, 0);
    return;
  }

  if (selectedCategory !== "Music") return;

  modeSelectionScreen.hidden = true;
  clubHomeScreen.hidden = true;
  homeScreen.hidden = false;
  roomsScreen.hidden = false;
  showSavedDraftPrompt();
  updateStartButton();
  window.scrollTo(0, 0);
});

document.querySelector("#back-to-gym-modes").addEventListener("click", () => openModeSelection("Gym"));

blindRankingModeButton.addEventListener("click", () => {
  if (selectedCategory === "Food") {
    activeFoodType = "all";
    startFoodBlindRanking();
  } else if (selectedCategory === "Gym") {
    pendingGymMode = "Blind Ranking";
    modeSelectionScreen.hidden = true;
    gymFocusScreen.hidden = false;
    document.querySelector('[data-gym-focus="full"]').click();
    window.scrollTo(0, 0);
  } else if (selectedCategory === "Music") {
    showBlindRankingMusicGenres();
  }
});

document.querySelector("#blind-ranking-modes").addEventListener("click", () => openModeSelection(blindRankingCategory));
document.querySelector("#blind-ranking-home").addEventListener("click", returnToClubHome);
document.querySelector("#blind-ranking-play-again").addEventListener("click", playAgainBlindRanking);
blindRankingMusicRetry.addEventListener("click", () => loadMusicBlindRanking(blindRankingGenre));

document.querySelector("#back-to-food-modes").addEventListener("click", () => openModeSelection("Food"));

document.querySelectorAll("[data-food-type]").forEach((button) => {
  button.addEventListener("click", () => {
    activeFoodType = button.dataset.foodType;
    foodTypeScreen.hidden = true;

    if (pendingFoodMode === "Builder") {
      builderScreen.hidden = false;
      builderResultsScreen.hidden = true;
      document.querySelector("#back-to-builder-modes").textContent = "← Food modes";
      buildBuilderBoard("Food", builderBoardFoodType !== activeFoodType);
      builderBoardFoodType = activeFoodType;
      window.scrollTo(0, 0);
      return;
    }

    activeCategoryAuction = "Food";
    foodAuctionScreen.hidden = false;
    foodAuctionSetup.hidden = false;
    foodAuctionPreview.hidden = true;
    foodAuctionResults.hidden = true;
    foodAuctionMessage.textContent = "";
    document.querySelector("#food-auction-label").textContent = getFoodAuctionLabel();
    document.querySelector("#food-auction-title").textContent = "Set your table.";
    document.querySelector("#food-auction-setup-description").textContent = "Two players. $20 each. Five food slots.";
    document.querySelector("#food-auction-item-label").textContent = "foods";
    document.querySelector("#food-auction-modes").textContent = "← Food modes";
    window.scrollTo(0, 0);
  });
});

function getFoodTypeName() {
  if (activeFoodType === "meal") return "Meals";
  if (activeFoodType === "snack") return "Snacks & Sides";
  return "Everything";
}

function getFoodsForActiveType() {
  if (activeFoodType === "all") return foods;
  return foods.filter((food) => food.type === activeFoodType);
}

function getFoodAuctionLabel() {
  return `FOOD AUCTION · ${getFoodTypeName().toUpperCase()}`;
}

function startFoodBlindRanking() {
  startBlindRankingRound(chooseFiveUniqueItems(foods), "Food");
}

function startGymBlindRanking() {
  blindRankingGymFocus = activeGymFocus;
  startBlindRankingRound(chooseFiveUniqueItems(getGymExercisesForFocus()), "Gym");
}

function chooseFiveUniqueItems(items) {
  const chosenItems = [];
  shuffleItems(items).forEach((item) => {
    const itemName = item.name || item.trackName;
    if (!chosenItems.some((chosenItem) => (chosenItem.name || chosenItem.trackName) === itemName)
      && chosenItems.length < 5) {
      chosenItems.push(item);
    }
  });
  return chosenItems;
}

function startBlindRankingRound(items, category) {
  blindRankingCategory = category;
  blindRankingItems = items.map((item) => ({
    name: item.name || item.trackName,
    artist: item.artist || item.artistName || "",
    artworkUrl100: item.artworkUrl100 || ""
  }));
  blindRankingAssignments = [null, null, null, null, null];
  blindRankingCurrentIndex = 0;
  blindRankingMusicGenreStep.hidden = true;
  blindRankingPlayView.hidden = false;
  blindRankingResultsView.hidden = true;
  modeSelectionScreen.hidden = true;
  blindRankingScreen.hidden = false;
  document.querySelector("#blind-ranking-modes").textContent = `← ${category} modes`;
  document.querySelector("#blind-ranking-category-label").textContent = getBlindRankingLabel();
  document.querySelector("#blind-ranking-play-label").textContent = getBlindRankingLabel();
  document.querySelector("#blind-ranking-results-label").textContent = getBlindRankingResultsLabel();
  blindRankingResults.classList.toggle("is-music-ranking", category === "Music");
  document.querySelector("#blind-ranking-results").setAttribute("aria-label", `${category} items ranked from best to worst`);
  document.querySelector("#blind-ranking-item-label").textContent = category === "Gym" ? "NEXT EXERCISE" : category === "Music" ? "NEXT SONG" : "NEXT FOOD";
  renderBlindRankingRound();
  window.scrollTo(0, 0);
}

function getBlindRankingLabel() {
  if (blindRankingCategory === "Gym") return `GYM · ${getGymFocusName().toUpperCase()} · BLIND RANKING`;
  if (blindRankingCategory === "Music") return `MUSIC · ${blindRankingGenre.toUpperCase()} · BLIND RANKING`;
  return "FOOD · BLIND RANKING";
}

function getBlindRankingResultsLabel() {
  if (blindRankingCategory === "Gym") return `YOUR ${getGymFocusName().toUpperCase()} RANKING`;
  if (blindRankingCategory === "Music") return `YOUR ${blindRankingGenre.toUpperCase()} SONG RANKING`;
  return "YOUR FOOD RANKING";
}

function getBlindRankingItemName() {
  if (blindRankingCategory === "Gym") return "exercise";
  if (blindRankingCategory === "Music") return "song";
  return "food";
}

function playAgainBlindRanking() {
  if (blindRankingCategory === "Music") {
    loadMusicBlindRanking(blindRankingGenre);
  } else if (blindRankingCategory === "Gym") {
    activeGymFocus = blindRankingGymFocus;
    startGymBlindRanking();
  } else {
    startFoodBlindRanking();
  }
}

function renderBlindRankingRound() {
  if (blindRankingCurrentIndex === blindRankingItems.length) {
    showBlindRankingResults();
    return;
  }

  blindRankingProgress.textContent = `${blindRankingCurrentIndex + 1} / 5`;
  const currentItem = blindRankingItems[blindRankingCurrentIndex];
  blindRankingItemName.textContent = currentItem.name;
  blindRankingArtist.textContent = currentItem.artist;
  blindRankingArtist.hidden = !currentItem.artist;
  blindRankingArtwork.hidden = !currentItem.artworkUrl100;
  blindRankingArtwork.removeAttribute("src");
  if (currentItem.artworkUrl100) {
    blindRankingArtwork.src = currentItem.artworkUrl100;
    blindRankingArtwork.onerror = () => { blindRankingArtwork.hidden = true; };
  }
  blindRankingSlots.replaceChildren();

  blindRankingAssignments.forEach((assignedItem, rankIndex) => {
    const rank = rankIndex + 1;
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "blind-ranking-slot";
    slot.disabled = Boolean(assignedItem);
    slot.setAttribute("aria-label", assignedItem ? `Rank ${rank}: ${assignedItem.name}` : `Assign current ${getBlindRankingItemName()} to rank ${rank}`);

    const rankNumber = document.createElement("span");
    rankNumber.className = "blind-ranking-slot-number";
    rankNumber.textContent = `0${rank}`;
    const rankName = document.createElement("span");
    rankName.className = "blind-ranking-slot-name";
    rankName.textContent = rank === 1 ? "Best" : rank === 5 ? "Worst" : `Rank ${rank}`;
    const assignedName = document.createElement("strong");
    assignedName.textContent = assignedItem ? assignedItem.name : "Available";
    slot.append(rankNumber, rankName, assignedName);
    if (assignedItem && assignedItem.artist) {
      const assignedArtist = document.createElement("small");
      assignedArtist.className = "blind-ranking-slot-artist";
      assignedArtist.textContent = assignedItem.artist;
      slot.append(assignedArtist);
    }

    if (!assignedItem) {
      slot.addEventListener("click", () => assignBlindRankingRank(rankIndex));
    } else {
      slot.classList.add("is-filled");
    }
    blindRankingSlots.append(slot);
  });
}

function assignBlindRankingRank(rankIndex) {
  if (blindRankingCurrentIndex >= blindRankingItems.length || blindRankingAssignments[rankIndex]) return;
  blindRankingAssignments[rankIndex] = blindRankingItems[blindRankingCurrentIndex];
  blindRankingCurrentIndex += 1;
  renderBlindRankingRound();
}

function showBlindRankingResults() {
  blindRankingPlayView.hidden = true;
  blindRankingResultsView.hidden = false;
  blindRankingResults.replaceChildren();

  blindRankingAssignments.forEach((rankedItem, rankIndex) => {
    const result = document.createElement("li");
    if (rankIndex === 0) result.classList.add("is-top-ranked");
    const rank = document.createElement("span");
    rank.className = "blind-ranking-result-rank";
    rank.textContent = `0${rankIndex + 1}`;
    const rankLabel = document.createElement("small");
    rankLabel.textContent = rankIndex === 0 ? "BEST" : rankIndex === 4 ? "WORST" : `RANK ${rankIndex + 1}`;
    rank.append(rankLabel);
    result.append(rank);

    if (blindRankingCategory === "Music") {
      if (rankedItem.artworkUrl100) {
        const artwork = document.createElement("img");
        artwork.src = rankedItem.artworkUrl100;
        artwork.alt = "";
        artwork.onerror = () => {
          artwork.onerror = null;
          artwork.removeAttribute("src");
          artwork.classList.add("is-unavailable");
        };
        result.append(artwork);
      } else {
        const artworkPlaceholder = document.createElement("span");
        artworkPlaceholder.className = "blind-ranking-result-art-placeholder";
        artworkPlaceholder.setAttribute("aria-hidden", "true");
        result.append(artworkPlaceholder);
      }
    }

    const copy = document.createElement("div");
    copy.className = "blind-ranking-result-copy";
    const name = document.createElement("strong");
    name.textContent = rankedItem.name;
    copy.append(name);
    if (rankedItem.artist) {
      const artist = document.createElement("small");
      artist.textContent = rankedItem.artist;
      copy.append(artist);
    }
    result.append(copy);
    blindRankingResults.append(result);
  });
}

function showBlindRankingMusicGenres() {
  blindRankingCategory = "Music";
  blindRankingScreen.hidden = false;
  modeSelectionScreen.hidden = true;
  blindRankingMusicGenreStep.hidden = false;
  blindRankingMusicGenreChoices.hidden = false;
  blindRankingMusicLoading.hidden = true;
  blindRankingMusicStatus.hidden = true;
  blindRankingMusicRetry.hidden = true;
  blindRankingPlayView.hidden = true;
  blindRankingResultsView.hidden = true;
  document.querySelector("#blind-ranking-category-label").textContent = "MUSIC · BLIND RANKING";
  document.querySelector("#blind-ranking-modes").textContent = "← Music modes";
  blindRankingMusicGenres.replaceChildren();

  Object.keys(songPools).forEach((genre) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mode-card music-builder-genre-card";
    const status = document.createElement("span");
    status.className = "mode-status";
    status.textContent = "MUSIC GENRE";
    const main = document.createElement("span");
    main.className = "mode-card-main";
    const name = document.createElement("strong");
    name.textContent = genre;
    const arrow = document.createElement("span");
    arrow.className = "mode-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    main.append(name, arrow);
    const description = document.createElement("span");
    description.className = "mode-description";
    description.textContent = "Choose five songs to rank.";
    button.append(status, main, description);
    button.addEventListener("click", () => loadMusicBlindRanking(genre));
    blindRankingMusicGenres.append(button);
  });

  window.scrollTo(0, 0);
}

async function getFiveBlindRankingSongs(genre, requestId) {
  const sourceSongs = songPools[genre] || [];
  const seenSourceKeys = [];
  const songsToSearch = shuffleBuilderSongs(sourceSongs.filter((song) => {
    const songKey = getSongKey(song);
    if (seenSourceKeys.includes(songKey)) return false;
    seenSourceKeys.push(songKey);
    return true;
  }));
  const realSongs = [];
  const usedSongKeys = [];
  const usedTrackIds = [];

  for (let startIndex = 0; startIndex < songsToSearch.length && realSongs.length < 5; startIndex += 5) {
    if (requestId !== musicBuilderRequest) return null;
    const batch = songsToSearch.slice(startIndex, startIndex + 5);
    let failedRequests = 0;
    const results = await Promise.all(batch.map(async (song) => {
      try {
        return await findSongOnItunes(song, false);
      } catch (error) {
        failedRequests += 1;
        return null;
      }
    }));

    if (requestId !== musicBuilderRequest) return null;
    results.forEach((song) => {
      if (!song || realSongs.length >= 5) return;
      const songKey = getSongKey({ title: song.trackName, artist: song.artistName });
      if (usedSongKeys.includes(songKey)) return;
      if (song.trackId && usedTrackIds.includes(song.trackId)) return;
      usedSongKeys.push(songKey);
      if (song.trackId) usedTrackIds.push(song.trackId);
      realSongs.push(song);
    });

    if (failedRequests === batch.length && realSongs.length === 0) {
      throw new Error("The music service is unavailable. Check your connection and try again.");
    }
  }

  if (requestId !== musicBuilderRequest) return null;
  if (realSongs.length < 5) {
    throw new Error(`Only ${realSongs.length} distinct songs were found. Choose another genre or try again.`);
  }
  return realSongs;
}

async function loadMusicBlindRanking(genre) {
  if (musicBuilderLoading) return;
  musicBuilderLoading = true;
  const requestId = ++musicBuilderRequest;
  blindRankingGenre = genre;
  blindRankingScreen.hidden = false;
  modeSelectionScreen.hidden = true;
  blindRankingMusicGenreStep.hidden = false;
  blindRankingMusicGenreChoices.hidden = true;
  blindRankingMusicLoading.hidden = false;
  blindRankingMusicStatus.hidden = true;
  blindRankingMusicRetry.hidden = true;
  blindRankingPlayView.hidden = true;
  blindRankingResultsView.hidden = true;

  try {
    const songs = await getFiveBlindRankingSongs(genre, requestId);
    if (requestId !== musicBuilderRequest) return;
    musicBuilderLoading = false;
    blindRankingMusicLoading.hidden = true;
    startBlindRankingRound(songs, "Music");
  } catch (error) {
    if (requestId !== musicBuilderRequest) return;
    musicBuilderLoading = false;
    blindRankingMusicLoading.hidden = true;
    blindRankingMusicGenreChoices.hidden = false;
    blindRankingMusicStatus.textContent = error.message;
    blindRankingMusicStatus.hidden = false;
    blindRankingMusicRetry.hidden = false;
  }
}

document.querySelectorAll("[data-gym-focus]").forEach((button) => {
  button.addEventListener("click", () => {
    activeGymFocus = button.dataset.gymFocus;
    gymFocusScreen.hidden = true;

    if (pendingGymMode === "Blind Ranking") {
      startGymBlindRanking();
      return;
    }

    if (pendingGymMode === "Builder") {
      builderScreen.hidden = false;
      builderResultsScreen.hidden = true;
      document.querySelector("#back-to-builder-modes").textContent = "← Gym modes";
      buildBuilderBoard("Gym", builderBoardFocus !== activeGymFocus);
      builderBoardFocus = activeGymFocus;
      window.scrollTo(0, 0);
      return;
    }

    activeCategoryAuction = "Gym";
    foodAuctionScreen.hidden = false;
    foodAuctionSetup.hidden = false;
    foodAuctionPreview.hidden = true;
    foodAuctionResults.hidden = true;
    document.querySelector("#food-auction-label").textContent = `GYM AUCTION · ${getGymFocusName().toUpperCase()}`;
    document.querySelector("#food-auction-title").textContent = "Set your lineup.";
    document.querySelector("#food-auction-setup-description").textContent = "Two players. $20 each. Five exercise slots.";
    document.querySelector("#food-auction-item-label").textContent = "exercises";
    document.querySelector("#food-auction-modes").textContent = "← Gym modes";
    window.scrollTo(0, 0);
  });
});

function getGymFocusName() {
  if (activeGymFocus === "upper") return "Upper Body";
  if (activeGymFocus === "lower") return "Lower Body";
  return "Full Body";
}

function shuffleItems(items) {
  const shuffledItems = items.slice();
  for (let i = shuffledItems.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffledItems[i], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[i]];
  }
  return shuffledItems;
}

function getGymExercisesForFocus() {
  if (activeGymFocus === "upper") return exercises.filter((item) => item.group === "upper");
  if (activeGymFocus === "lower") return exercises.filter((item) => item.group === "lower");
  return exercises;
}

function getFullBodyBuilderItems(price) {
  return shuffleItems(exercises.filter((item) => item.price === price)).slice(0, 5);
}

function updateFoodAuctionStartButton() {
  foodAuctionStartButton.disabled = !foodAuctionPlayerOneInput.value.trim()
    || !foodAuctionPlayerTwoInput.value.trim();
}

foodAuctionPlayerOneInput.addEventListener("input", updateFoodAuctionStartButton);
foodAuctionPlayerTwoInput.addEventListener("input", updateFoodAuctionStartButton);

function chooseCategoryAuctionItems() {
  if (activeCategoryAuction === "Gym") {
    return takeTenUniqueItems(getGymExercisesForFocus());
  }
  return takeTenUniqueItems(getFoodsForActiveType());
}

function takeTenUniqueItems(items) {
  const selectedItems = [];
  shuffleItems(items).forEach((item) => {
    if (!selectedItems.some((selectedItem) => selectedItem.name === item.name) && selectedItems.length < 10) {
      selectedItems.push(item);
    }
  });
  return selectedItems;
}

function startCategoryAuctionRound() {
  if (!foodAuctionPlayerOneInput.value.trim() || !foodAuctionPlayerTwoInput.value.trim()) return;
  categoryAuctionItems = chooseCategoryAuctionItems();
  if (categoryAuctionItems.length !== 10) {
    foodAuctionMessage.textContent = "There are not enough unique items for this auction. Choose another focus.";
    return;
  }
  categoryAuctionPlayers = [
    { name: foodAuctionPlayerOneInput.value.trim(), budget: 20, items: [] },
    { name: foodAuctionPlayerTwoInput.value.trim(), budget: 20, items: [] }
  ];
  categoryAuctionCurrentIndex = 0;
  categoryAuctionOpeningPlayerIndex = 0;
  categoryAuctionComplete = false;
  foodAuctionMessage.textContent = "";
  foodAuctionBidError.hidden = true;
  renderCategoryAuctionPlayers();
  foodAuctionSetup.hidden = true;
  foodAuctionPreview.hidden = false;
  foodAuctionResults.hidden = true;
  beginCategoryAuctionItem();
  window.scrollTo(0, 0);
}

foodAuctionStartButton.addEventListener("click", () => {
  if (foodAuctionStartButton.disabled) return;
  startCategoryAuctionRound();
});

function getCategoryAuctionMinimumBid() {
  return categoryAuctionCurrentBid === 0 ? 1 : categoryAuctionCurrentBid + 1;
}

function getCategoryAuctionMaximumBid(player) {
  const emptySlotsAfterWinning = 5 - (player.items.length + 1);
  return player.budget - emptySlotsAfterWinning;
}

function canCategoryAuctionPlayerBid(playerIndex) {
  const player = categoryAuctionPlayers[playerIndex];
  return Boolean(player)
    && player.items.length < 5
    && !categoryAuctionDeclined[playerIndex]
    && getCategoryAuctionMaximumBid(player) >= getCategoryAuctionMinimumBid();
}

function renderCategoryAuctionPlayers() {
  categoryAuctionPlayers.forEach((player, playerIndex) => {
    const number = playerIndex === 0 ? "one" : "two";
    document.querySelector(`#food-auction-player-${number}`).textContent = player.name;
    const itemLabel = activeCategoryAuction === "Gym" ? "exercises" : "foods";
    document.querySelector(`#food-auction-player-${number}-summary`).textContent = `$${player.budget} remaining · ${player.items.length} / 5 ${itemLabel}`;
    const lineup = document.querySelector(`#food-auction-player-${number}-lineup`);
    lineup.replaceChildren();

    player.items.forEach((auctionItem, itemIndex) => {
      const item = document.createElement("li");
      item.textContent = `${itemIndex + 1}. ${auctionItem.name} · $${auctionItem.paid}`;
      lineup.append(item);
    });
  });
}

function updateCategoryAuctionTurn() {
  if (categoryAuctionComplete) {
    document.querySelector("#food-auction-turn").textContent = "Auction complete";
    foodAuctionBidButton.disabled = true;
    foodAuctionPassButton.disabled = true;
    foodAuctionBidInput.disabled = true;
    return;
  }

  const player = categoryAuctionPlayers[categoryAuctionTurnIndex];
  const minimumBid = getCategoryAuctionMinimumBid();
  document.querySelector("#food-auction-turn").textContent = `${player.name}'s turn`;
  document.querySelector("#food-auction-bid-amount").textContent = String(categoryAuctionCurrentBid);
  document.querySelector("#food-auction-bid-status").textContent = categoryAuctionHighBidderIndex === null
    ? "No bids yet."
    : `${categoryAuctionPlayers[categoryAuctionHighBidderIndex].name} is high at $${categoryAuctionCurrentBid}.`;
  const itemLabel = activeCategoryAuction === "Gym" ? "Exercise" : "Food";
  foodAuctionPassButton.textContent = categoryAuctionHighBidderIndex === null ? `Skip This ${itemLabel}` : "Let Them Have It";
  foodAuctionBidInput.min = String(minimumBid);
  foodAuctionBidInput.max = String(getCategoryAuctionMaximumBid(player));
  foodAuctionBidInput.value = String(minimumBid);
  foodAuctionBidInput.disabled = false;
  foodAuctionPassButton.disabled = false;
  foodAuctionBidButton.disabled = !canCategoryAuctionPlayerBid(categoryAuctionTurnIndex);
  foodAuctionBidError.hidden = true;
}

function beginCategoryAuctionItem() {
  if (categoryAuctionCurrentIndex >= categoryAuctionItems.length) {
    categoryAuctionComplete = true;
    document.querySelector("#food-auction-progress").textContent = "10 / 10";
    const itemLabel = activeCategoryAuction === "Gym" ? "exercises" : "foods";
    foodAuctionMessage.textContent = `All ten ${itemLabel} have been auctioned.`;
    showCategoryAuctionResults();
    return;
  }

  categoryAuctionCurrentBid = 0;
  categoryAuctionHighBidderIndex = null;
  categoryAuctionOpeningPassCount = 0;
  categoryAuctionDeclined = [false, false];
  categoryAuctionTurnIndex = categoryAuctionOpeningPlayerIndex;
  document.querySelector("#food-auction-progress").textContent = `${categoryAuctionCurrentIndex + 1} / 10`;
  document.querySelector("#food-auction-current-food").textContent = categoryAuctionItems[categoryAuctionCurrentIndex].name;
  foodAuctionBidInput.disabled = false;
  foodAuctionPassButton.disabled = false;

  if (categoryAuctionPlayers[0].items.length === 5) {
    const itemLabel = activeCategoryAuction === "Gym" ? "exercise" : "food";
    awardCategoryAuctionItem(1, 1, `${categoryAuctionPlayers[0].name} has a full lineup. ${categoryAuctionPlayers[1].name} gets this ${itemLabel} for $1.`);
  } else if (categoryAuctionPlayers[1].items.length === 5) {
    const itemLabel = activeCategoryAuction === "Gym" ? "exercise" : "food";
    awardCategoryAuctionItem(0, 1, `${categoryAuctionPlayers[1].name} has a full lineup. ${categoryAuctionPlayers[0].name} gets this ${itemLabel} for $1.`);
  } else {
    updateCategoryAuctionTurn();
  }
}

function showCategoryAuctionResults() {
  categoryAuctionComplete = true;
  foodAuctionBidButton.disabled = true;
  foodAuctionPassButton.disabled = true;
  foodAuctionBidInput.disabled = true;
  foodAuctionPreview.hidden = true;
  foodAuctionResults.hidden = false;
  foodAuctionResultPlayers.replaceChildren();

  categoryAuctionPlayers.forEach((player, playerIndex) => {
    const panel = document.createElement("section");
    panel.className = "food-auction-result-player";
    const heading = document.createElement("h2");
    heading.textContent = player.name;
    const totals = document.createElement("p");
    totals.className = "food-auction-result-totals";
    const itemLabel = activeCategoryAuction === "Gym" ? "exercises" : "foods";
    totals.textContent = `${player.items.length} / 5 ${itemLabel} · Spent $${20 - player.budget} · $${player.budget} remaining`;
    const lineup = document.createElement("ol");
    lineup.setAttribute("aria-label", `${player.name}'s selected ${itemLabel}`);

    player.items.forEach((auctionItem, itemIndex) => {
      const item = document.createElement("li");
      const number = document.createElement("span");
      const name = document.createElement("strong");
      const paid = document.createElement("span");
      number.textContent = String(itemIndex + 1).padStart(2, "0");
      name.textContent = auctionItem.name;
      paid.textContent = `$${auctionItem.paid}`;
      item.append(number, name, paid);
      lineup.append(item);
    });

    panel.append(heading, totals, lineup);
    foodAuctionResultPlayers.append(panel);
  });

  document.querySelector("#food-auction-results-label").textContent = activeCategoryAuction === "Gym"
    ? `GYM AUCTION · ${getGymFocusName().toUpperCase()}`
    : activeCategoryAuction === "Food" ? getFoodAuctionLabel()
    : `${activeCategoryAuction.toUpperCase()} AUCTION`;
  document.querySelector("#food-auction-results-title").textContent = activeCategoryAuction === "Gym"
    ? "The final exercise lineup."
    : "The final food lineup.";

  window.scrollTo(0, 0);
}

function awardCategoryAuctionItem(winnerIndex, amount, message) {
  if (categoryAuctionComplete) return;
  const winner = categoryAuctionPlayers[winnerIndex];
  const auctionItem = categoryAuctionItems[categoryAuctionCurrentIndex];
  if (!winner || winner.items.length >= 5 || winner.budget < amount) return;

  winner.budget -= amount;
  winner.items.push({ name: auctionItem.name, paid: amount });
  const itemLabel = activeCategoryAuction === "Gym" ? "exercise" : "food";
  foodAuctionMessage.textContent = message || `${winner.name} wins this ${itemLabel} for $${amount}.`;
  renderCategoryAuctionPlayers();
  categoryAuctionCurrentIndex += 1;
  categoryAuctionOpeningPlayerIndex = 1 - categoryAuctionOpeningPlayerIndex;
  beginCategoryAuctionItem();
}

function placeCategoryAuctionBid() {
  if (categoryAuctionComplete || !canCategoryAuctionPlayerBid(categoryAuctionTurnIndex)) return;

  const enteredBid = foodAuctionBidInput.value.trim();
  const amount = Number(enteredBid);
  const minimumBid = getCategoryAuctionMinimumBid();
  const maximumBid = getCategoryAuctionMaximumBid(categoryAuctionPlayers[categoryAuctionTurnIndex]);
  if (!/^\d+$/.test(enteredBid) || !Number.isSafeInteger(amount) || amount < minimumBid) {
    foodAuctionBidError.textContent = `Enter a whole-dollar bid of at least $${minimumBid}.`;
    foodAuctionBidError.hidden = false;
    return;
  }
  if (amount > maximumBid) {
    const itemLabel = activeCategoryAuction === "Gym" ? "exercise" : "food";
    foodAuctionBidError.textContent = `Your highest allowed bid is $${maximumBid}. Keep $${5 - (categoryAuctionPlayers[categoryAuctionTurnIndex].items.length + 1)} for remaining ${itemLabel} slots.`;
    foodAuctionBidError.hidden = false;
    return;
  }

  categoryAuctionCurrentBid = amount;
  categoryAuctionHighBidderIndex = categoryAuctionTurnIndex;
  categoryAuctionTurnIndex = 1 - categoryAuctionTurnIndex;
  categoryAuctionOpeningPassCount = 0;
  foodAuctionBidError.hidden = true;

  if (categoryAuctionDeclined[categoryAuctionTurnIndex]) {
    awardCategoryAuctionItem(categoryAuctionHighBidderIndex, categoryAuctionCurrentBid);
  } else {
    updateCategoryAuctionTurn();
  }
}

function passOnCategoryAuctionItem() {
  if (categoryAuctionComplete) return;

  if (categoryAuctionHighBidderIndex !== null) {
    categoryAuctionDeclined[categoryAuctionTurnIndex] = true;
    awardCategoryAuctionItem(categoryAuctionHighBidderIndex, categoryAuctionCurrentBid);
    return;
  }

  categoryAuctionDeclined[categoryAuctionTurnIndex] = true;
  if (categoryAuctionOpeningPassCount === 0) {
    categoryAuctionOpeningPassCount = 1;
    categoryAuctionTurnIndex = 1 - categoryAuctionTurnIndex;
    updateCategoryAuctionTurn();
    return;
  }

  const preferredWinner = categoryAuctionOpeningPlayerIndex;
  const winnerIndex = categoryAuctionPlayers[preferredWinner].items.length < 5 ? preferredWinner : 1 - preferredWinner;
  const winner = categoryAuctionPlayers[winnerIndex];
  const itemLabel = activeCategoryAuction === "Gym" ? "exercise" : "food";
  awardCategoryAuctionItem(winnerIndex, 1, `Both skipped. ${winner.name} gets this ${itemLabel} for $1.`);
}

foodAuctionBidButton.addEventListener("click", placeCategoryAuctionBid);
foodAuctionBidInput.addEventListener("input", () => {
  foodAuctionBidError.hidden = true;
});
foodAuctionPassButton.addEventListener("click", passOnCategoryAuctionItem);

document.querySelector("#food-auction-modes").addEventListener("click", () => openModeSelection(activeCategoryAuction));
document.querySelector("#food-auction-home").addEventListener("click", returnToClubHome);
document.querySelector("#food-auction-play-again").addEventListener("click", startCategoryAuctionRound);

function pickFiveBuilderItems(price, category) {
  if (category === "Gym") {
    if (activeGymFocus === "full") return getFullBodyBuilderItems(price);
    return shuffleItems(getGymExercisesForFocus().filter((item) => item.price === price)).slice(0, 5);
  }
  const availableFoods = category === "Food" ? getFoodsForActiveType() : foods;
  return shuffleItems(availableFoods.filter((item) => item.price === price)).slice(0, 5);
}

function buildBuilderBoard(category, startFresh = false) {
  activeBuilderCategory = category;
  builderBoardView.hidden = false;
  musicBuilderGenreStep.hidden = true;
  builderPriceBoard.replaceChildren();
  builderSelectionMessage.textContent = "";
  document.querySelector("#builder-type-label").textContent = category === "Gym"
    ? `GYM BUILDER · ${getGymFocusName().toUpperCase()}`
    : category === "Food" ? `FOOD BUILDER · ${getFoodTypeName().toUpperCase()}`
    : `${category.toUpperCase()} BUILDER`;
  document.querySelector("#builder-title").textContent = category === "Gym"
    ? "Build your training lineup."
    : category === "Music" ? "Build your playlist."
    : "Build your lineup.";
  document.querySelector("#builder-price-board").setAttribute("aria-label", `${category} options by price tier`);

  if (startFresh || builderBoards[category].length === 0) {
    builderBoards[category] = [];
    builderSelections[category] = [];
    builderBudgets[category] = 20;
    [5, 4, 3, 2, 1].forEach((price) => {
      builderBoards[category].push(...pickFiveBuilderItems(price, category));
    });
  }

  updateBuilderSummary();

  [5, 4, 3, 2, 1].forEach((price) => {
    const tier = document.createElement("section");
    tier.className = "food-price-tier";

    const heading = document.createElement("h2");
    heading.textContent = `$${price}`;

    const tierItems = builderBoards[category].filter((item) => item.price === price);
    if ((category === "Gym" || category === "Food") && tierItems.length < 5) {
      const availableCount = document.createElement("small");
      availableCount.className = "builder-tier-count";
      availableCount.textContent = `${tierItems.length} available`;
      heading.append(availableCount);
    }

    const itemsList = document.createElement("ul");
    tierItems.forEach((item) => {
      const listItem = document.createElement("li");
      const optionButton = document.createElement("button");
      optionButton.type = "button";
      optionButton.className = "food-option";
      if (category === "Music") {
        optionButton.classList.add("music-builder-option");
        if (item.artworkUrl100) {
          const artwork = document.createElement("img");
          artwork.className = "music-builder-artwork";
          artwork.src = item.artworkUrl100;
          artwork.alt = "";
          artwork.loading = "lazy";
          artwork.onerror = () => { artwork.hidden = true; };
          optionButton.append(artwork);
        } else {
          const placeholder = document.createElement("span");
          placeholder.className = "music-builder-artwork-placeholder";
          placeholder.setAttribute("aria-hidden", "true");
          optionButton.append(placeholder);
        }
        const songCopy = document.createElement("span");
        songCopy.className = "music-builder-song-copy";
        const songTitle = document.createElement("strong");
        const artistName = document.createElement("small");
        songTitle.textContent = item.trackName;
        artistName.textContent = item.artistName;
        songCopy.append(songTitle, artistName);
        optionButton.append(songCopy);
      } else {
        optionButton.textContent = item.name;
      }
      const itemName = category === "Music" ? item.trackName : item.name;
      const itemArtist = category === "Music" ? item.artistName : "";
      optionButton.dataset.name = itemName;
      optionButton.dataset.artist = itemArtist;
      optionButton.dataset.price = String(item.price);
      const isSelected = builderSelections[category].some((selectedItem) =>
        selectedItem.name === itemName && selectedItem.artist === itemArtist && selectedItem.price === item.price
      );
      optionButton.classList.toggle("is-selected", isSelected);
      optionButton.setAttribute("aria-pressed", String(isSelected));
      optionButton.addEventListener("click", selectBuilderItem);
      listItem.append(optionButton);
      itemsList.append(listItem);
    });

    tier.append(heading, itemsList);
    builderPriceBoard.append(tier);
  });
}

function updateBuilderSummary() {
  const selection = builderSelections[activeBuilderCategory];
  builderBudgetRemaining.textContent = `$${builderBudgets[activeBuilderCategory]}`;
  builderLineupCount.textContent = `${selection.length} / 5`;
  finishBuilderDraftButton.disabled = selection.length !== 5;
}

function showBuilderResults() {
  const selection = builderSelections[activeBuilderCategory];
  if (selection.length !== 5) return;

  builderResultsLineup.replaceChildren();
  selection.forEach((selectedItem) => {
    const listItem = document.createElement("li");
    if (activeBuilderCategory === "Music") {
      const musicArtwork = document.createElement("span");
      musicArtwork.className = "music-builder-result-art";
      if (selectedItem.artworkUrl100) {
        const artwork = document.createElement("img");
        artwork.src = selectedItem.artworkUrl100;
        artwork.alt = "";
        artwork.loading = "lazy";
        artwork.onerror = () => { artwork.hidden = true; };
        musicArtwork.append(artwork);
      }
      listItem.append(musicArtwork);
    }
    const price = document.createElement("strong");
    price.textContent = `$${selectedItem.price}`;
    if (activeBuilderCategory === "Music") {
      listItem.classList.add("music-builder-result-item");
      const songCopy = document.createElement("span");
      const title = document.createElement("span");
      const artist = document.createElement("small");
      songCopy.className = "music-builder-result-copy";
      title.textContent = selectedItem.name;
      artist.textContent = selectedItem.artist;
      songCopy.append(title, artist);
      listItem.append(songCopy, price);
    } else {
      const name = document.createElement("span");
      name.textContent = selectedItem.name;
      listItem.append(name, price);
    }
    builderResultsLineup.append(listItem);
  });

  const builderName = activeBuilderCategory === "Gym"
    ? `GYM BUILDER · ${getGymFocusName().toUpperCase()}`
    : activeBuilderCategory === "Food" ? `FOOD BUILDER · ${getFoodTypeName().toUpperCase()}`
    : `${activeBuilderCategory.toUpperCase()} BUILDER`;
  document.querySelector("#builder-results-type-label").textContent = builderName;
  builderResultsTitle.textContent = activeBuilderCategory === "Gym"
    ? "Your training lineup."
    : activeBuilderCategory === "Music" ? "Your five-song lineup."
    : "Your lineup.";
  document.querySelector("#results-to-builder-modes").textContent = `← ${activeBuilderCategory} modes`;
  const resultItemName = activeBuilderCategory === "Gym" ? "exercises" : activeBuilderCategory === "Music" ? "songs" : "foods";
  builderResultsLineup.setAttribute("aria-label", `Your five selected ${resultItemName}`);
  builderResultsSpent.textContent = `$${20 - builderBudgets[activeBuilderCategory]}`;
  builderResultsRemaining.textContent = `$${builderBudgets[activeBuilderCategory]}`;
  builderScreen.hidden = true;
  builderResultsScreen.hidden = false;
  window.scrollTo(0, 0);
}

function selectBuilderItem(event) {
  const optionButton = event.currentTarget;
  const itemName = optionButton.dataset.name;
  const itemArtist = optionButton.dataset.artist || "";
  const itemPrice = Number(optionButton.dataset.price);
  const selection = builderSelections[activeBuilderCategory];
  const budget = builderBudgets[activeBuilderCategory];
  let selectedIndex = -1;

  for (let i = 0; i < selection.length; i++) {
    if (selection[i].name === itemName && selection[i].artist === itemArtist && selection[i].price === itemPrice) {
      selectedIndex = i;
      break;
    }
  }

  if (selectedIndex !== -1) {
    selection.splice(selectedIndex, 1);
    builderBudgets[activeBuilderCategory] += itemPrice;
    optionButton.classList.remove("is-selected");
    optionButton.setAttribute("aria-pressed", "false");
    builderSelectionMessage.textContent = "";
    updateBuilderSummary();
    return;
  }

  if (selection.length >= 5) {
    builderSelectionMessage.textContent = "Your lineup is full. Remove an item to choose another.";
    return;
  }

  if (itemPrice > budget) {
    builderSelectionMessage.textContent = "That item would put you over your $20 budget.";
    return;
  }

  const artwork = optionButton.querySelector(".music-builder-artwork");
  selection.push({
    name: itemName,
    artist: itemArtist,
    price: itemPrice,
    artworkUrl100: artwork ? artwork.src : ""
  });
  builderBudgets[activeBuilderCategory] -= itemPrice;
  optionButton.classList.add("is-selected");
  optionButton.setAttribute("aria-pressed", "true");
  builderSelectionMessage.textContent = "";
  updateBuilderSummary();
}

builderModeButton.addEventListener("click", () => {
  if (!builderModeButton.disabled) {
    if (selectedCategory === "Food") {
      pendingFoodMode = "Builder";
      modeSelectionScreen.hidden = true;
      foodTypeScreen.hidden = false;
      document.querySelector('[data-food-type="all"]').click();
      window.scrollTo(0, 0);
      return;
    }

    if (selectedCategory === "Gym") {
      pendingGymMode = "Builder";
      modeSelectionScreen.hidden = true;
      gymFocusScreen.hidden = false;
      document.querySelector('[data-gym-focus="full"]').click();
      window.scrollTo(0, 0);
      return;
    }

    activeBuilderCategory = selectedCategory;
    modeSelectionScreen.hidden = true;
    builderResultsScreen.hidden = true;
    builderScreen.hidden = false;
    document.querySelector("#back-to-builder-modes").textContent = `← ${selectedCategory} modes`;

    if (selectedCategory === "Music") {
      loadMusicBuilderBoard("All Genres");
      window.scrollTo(0, 0);
      return;
    }

    musicBuilderGenreStep.hidden = true;
    builderBoardView.hidden = false;
    buildBuilderBoard(selectedCategory);
    window.scrollTo(0, 0);
  }
});

document.querySelector("#back-to-builder-modes").addEventListener("click", () => {
  openModeSelection(activeBuilderCategory);
});

finishBuilderDraftButton.addEventListener("click", showBuilderResults);

document.querySelector("#try-builder-again").addEventListener("click", () => {
  if (activeBuilderCategory === "Music") {
    loadMusicBuilderBoard(musicBuilderGenre);
    return;
  }
  builderResultsScreen.hidden = true;
  builderScreen.hidden = false;
  buildBuilderBoard(activeBuilderCategory, true);
  window.scrollTo(0, 0);
});

document.querySelector("#results-to-builder-modes").addEventListener("click", () => {
  openModeSelection(activeBuilderCategory);
});

function shuffleBuilderSongs(songsToShuffle) {
  const shuffledSongs = songsToShuffle.slice();
  for (let i = shuffledSongs.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffledSongs[i], shuffledSongs[randomIndex]] = [shuffledSongs[randomIndex], shuffledSongs[i]];
  }
  return shuffledSongs;
}

async function getTwentyFiveBuilderSongs(genre, requestId) {
  const songsToSearch = shuffleBuilderSongs(songPools[genre]);
  const realSongs = [];
  const usedSongKeys = [];
  const usedTrackIds = [];
  let searchFailed = false;

  for (let startIndex = 0; startIndex < songsToSearch.length && realSongs.length < 25; startIndex += 5) {
    if (requestId !== musicBuilderRequest) return [];
    const batch = songsToSearch.slice(startIndex, startIndex + 5);
    const results = await Promise.all(batch.map(async (song) => {
      try {
        const result = await findSongOnItunes(song, false);
        return result || {
          trackName: song.title,
          artistName: song.artist,
          artworkUrl100: ""
        };
      } catch (error) {
        searchFailed = true;
        return {
          trackName: song.title,
          artistName: song.artist,
          artworkUrl100: ""
        };
      }
    }));

    results.forEach((song) => {
      if (!song || realSongs.length >= 25) return;
      const songKey = getSongKey({ title: song.trackName, artist: song.artistName });
      if (usedSongKeys.includes(songKey)) return;
      if (song.trackId && usedTrackIds.includes(song.trackId)) return;
      usedSongKeys.push(songKey);
      if (song.trackId) usedTrackIds.push(song.trackId);
      realSongs.push(song);
    });
  }

  if (requestId !== musicBuilderRequest) return [];
  if (realSongs.length < 25) {
    if (searchFailed) throw new Error("The music search had a problem. Please try again.");
    throw new Error(`Only ${realSongs.length} matching songs were found. Please try again.`);
  }
  return realSongs;
}

function makeMusicBuilderBoard(songsForBoard) {
  const shuffledSongs = shuffleBuilderSongs(songsForBoard);
  const board = [];
  let songIndex = 0;
  [5, 4, 3, 2, 1].forEach((price) => {
    for (let i = 0; i < 5; i++) {
      const song = shuffledSongs[songIndex];
      board.push({
        name: song.trackName,
        artist: song.artistName,
        trackName: song.trackName,
        artistName: song.artistName,
        artworkUrl100: song.artworkUrl100 || "",
        price
      });
      songIndex += 1;
    }
  });
  return board;
}

async function loadMusicBuilderBoard(genre) {
  if (musicBuilderLoading) return;

  musicBuilderLoading = true;
  const requestId = ++musicBuilderRequest;
  activeBuilderCategory = "Music";
  musicBuilderGenre = genre;
  document.querySelector("#back-to-builder-modes").textContent = "← Music modes";
  builderScreen.hidden = false;
  builderResultsScreen.hidden = true;
  musicBuilderGenreStep.hidden = false;
  musicBuilderGenreChoices.hidden = true;
  musicBuilderLoadingScreen.hidden = false;
  musicBuilderStatus.hidden = true;
  musicBuilderRetryButton.hidden = true;
  builderBoardView.hidden = true;
  builderPriceBoard.replaceChildren();

  try {
    const songsForBoard = await getTwentyFiveBuilderSongs(genre, requestId);
    if (requestId !== musicBuilderRequest) return;
    musicBuilderLoading = false;
    musicBuilderLoadingScreen.hidden = true;
    builderBoards.Music = makeMusicBuilderBoard(songsForBoard);
    builderSelections.Music = [];
    builderBudgets.Music = 20;
    builderBoardView.hidden = false;
    musicBuilderGenreStep.hidden = true;
    buildBuilderBoard("Music");
    document.querySelector("#builder-type-label").textContent = `MUSIC BUILDER · ${genre.toUpperCase()}`;
    document.querySelector("#back-to-builder-modes").textContent = "← Music modes";
    window.scrollTo(0, 0);
  } catch (error) {
    if (requestId !== musicBuilderRequest) return;
    musicBuilderLoading = false;
    musicBuilderLoadingScreen.hidden = true;
    musicBuilderGenreChoices.hidden = true;
    musicBuilderStatus.textContent = error.message;
    musicBuilderStatus.hidden = false;
    musicBuilderRetryButton.hidden = false;
  }
}

Object.keys(songPools).forEach((genre) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "mode-card music-builder-genre-card";
  button.innerHTML = `<span class="mode-status">MUSIC GENRE</span><span class="mode-card-main"><strong></strong><span class="mode-arrow" aria-hidden="true">↗</span></span><span class="mode-description">Browse 25 songs</span>`;
  button.querySelector(".mode-card-main strong").textContent = genre;
  button.addEventListener("click", () => loadMusicBuilderBoard(genre));
  musicBuilderGenres.append(button);
});

musicBuilderRetryButton.addEventListener("click", () => {
  loadMusicBuilderBoard(musicBuilderGenre);
});

document.querySelector("#new-draft").addEventListener("click", () => {
  startDraft(players.map((player) => player.name));
});

function returnToClubHome() {
  musicBuilderRequest += 1;
  musicBuilderLoading = false;
  musicBuilderLoadingScreen.hidden = true;
  requestNumber += 1;
  if (advanceTimer) clearTimeout(advanceTimer);
  saveDraft();
  auctionScreen.hidden = true;
  modeSelectionScreen.hidden = true;
  blindRankingScreen.hidden = true;
  gymFocusScreen.hidden = true;
  foodTypeScreen.hidden = true;
  builderScreen.hidden = true;
  builderResultsScreen.hidden = true;
  foodAuctionScreen.hidden = true;
  clubHomeScreen.hidden = false;
  homeScreen.hidden = true;
  roomsScreen.hidden = true;
  updateStartButton();
  showSavedDraftPrompt();
  window.scrollTo(0, 0);
}

document.querySelector("#return-home").addEventListener("click", returnToClubHome);

document.querySelectorAll(".wordmark").forEach((wordmark) => {
  wordmark.addEventListener("click", (event) => {
    if (clubHomeScreen.hidden) {
      event.preventDefault();
      returnToClubHome();
    }
  });
});

showSavedDraftPrompt();

const howToPlayTrigger = document.querySelector("#how-to-play-trigger");
const howToPlayPopup = document.querySelector("#how-to-play-popup");
const howToPlayCloseButton = document.querySelector("#how-to-play-close");
const howToPlayHeader = document.querySelector(".header-help");

function closeHowToPlayPopup(returnFocus = false) {
  howToPlayPopup.hidden = true;
  howToPlayTrigger.setAttribute("aria-expanded", "false");
  if (returnFocus) howToPlayTrigger.focus();
}

howToPlayTrigger.addEventListener("click", () => {
  const isOpen = howToPlayTrigger.getAttribute("aria-expanded") === "true";
  if (isOpen) {
    closeHowToPlayPopup();
    return;
  }

  howToPlayPopup.hidden = false;
  howToPlayTrigger.setAttribute("aria-expanded", "true");
  howToPlayCloseButton.focus();
});

howToPlayCloseButton.addEventListener("click", () => closeHowToPlayPopup(true));

document.addEventListener("click", (event) => {
  if (!howToPlayPopup.hidden && !howToPlayHeader.contains(event.target)) {
    closeHowToPlayPopup();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !howToPlayPopup.hidden) {
    closeHowToPlayPopup(true);
  }
});
