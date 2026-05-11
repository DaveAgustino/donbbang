export interface Match {
  id: string;
  game: string;
  gameImage: string;
  title: string;
  matchType: string;
  isRanked: boolean;
  creator: string;
  creatorRank: string;
  winRate: string;
  wl: string;
  stake: number;
  mode: string;
  format: string;
  currentPlayers: number;
  maxPlayers: number;
  status: 'Recruiting' | 'Waiting' | 'In Progress' | 'Finished';
  deadline: string;
  map: string;
  entryFee: number;
  platform: string;
  region: string;
  startMode: string;
  bestOf: number;
  randomChar: boolean;
  totalPrize: number;
  payoutMethod: string;
  payoutCondition: string;
  gameId: string;
  currentRank: string;
  recentRecord: Array<'W' | 'L'>;
}

export interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  time: string;
  message: string;
}

export interface MatchResult {
  opponent: string;
  opponentAvatar: string;
  result: 'Win' | 'Loss';
  score: string;
  amount: number;
}

export const GAMES = ['All Games', 'TEKKEN 8', 'Overwatch 2', 'League of Legends', 'PUBG', 'StarCraft II', 'Valorant', 'Sudden Attack', 'Counter Strike 2'];
export const MATCH_TYPES = ['All', '1v1', '2v2', '4v4', '5v5'];
export const STAKES = ['All', 'Under 10K', '10K ~ 30K', '30K ~ 50K', '50K ~ 100K', 'Over 100K'];
export const SERVERS = ['All Servers', 'Asia', 'North America', 'Europe', 'Korea'];
export const MODES = ['All', 'Solo', 'Team', 'Squad'];
export const SORT_OPTIONS = ['Newest', 'Oldest', 'Stake High', 'Stake Low'];

export const MOCK_MATCHES: Match[] = [
  {
    id: '1', game: 'Overwatch 2', gameImage: 'ow2',
    title: '1v1 Duel', matchType: '1v1', isRanked: true,
    creator: 'Gamer01', creatorRank: 'Emerald 3 (Lv. 245)',
    winRate: '68%', wl: '45W 31L', stake: 15000,
    mode: 'Solo', format: '1 : 1',
    currentPlayers: 1, maxPlayers: 2,
    status: 'Recruiting', deadline: '2024.05.25 23:59',
    map: 'Random', entryFee: 15000, platform: 'PC', region: 'No Region Restriction',
    startMode: 'Immediately after match', bestOf: 3, randomChar: false,
    totalPrize: 30000, payoutMethod: 'Paid immediately after match ends',
    payoutCondition: 'Paid upon successful match completion',
    gameId: 'Gamer01', currentRank: 'Emerald 3 (Lv. 245)',
    recentRecord: ['W', 'W', 'L', 'W', 'W'],
  },
  {
    id: '2', game: 'League of Legends', gameImage: 'lol',
    title: '5v5 Team Ranked', matchType: '5v5', isRanked: true,
    creator: 'Gamer01', creatorRank: 'Diamond 1 (75 LP)',
    winRate: '54%', wl: '64W 54L', stake: 50000,
    mode: 'Team', format: '5 : 5',
    currentPlayers: 3, maxPlayers: 10,
    status: 'Waiting', deadline: '2024.05.25 23:59',
    map: 'Summoner\'s Rift', entryFee: 50000, platform: 'PC', region: 'Korea',
    startMode: 'Immediately after match', bestOf: 1, randomChar: false,
    totalPrize: 500000, payoutMethod: 'Paid immediately after match ends',
    payoutCondition: 'Paid upon successful match completion',
    gameId: 'Gamer01', currentRank: 'Diamond 1 (75 LP)',
    recentRecord: ['W', 'L', 'W', 'W', 'L'],
  },
  {
    id: '3', game: 'PUBG', gameImage: 'pubg',
    title: 'Squad Battle!', matchType: '4v4', isRanked: false,
    creator: 'ProGamer', creatorRank: 'Platinum 1 (Lv. 62)',
    winRate: '62%', wl: '128W 83L', stake: 20000,
    mode: 'Squad', format: '4 : 4',
    currentPlayers: 4, maxPlayers: 8,
    status: 'In Progress', deadline: '2024.05.25 23:59',
    map: 'Erangel', entryFee: 20000, platform: 'PC', region: 'Asia',
    startMode: 'Immediately after match', bestOf: 1, randomChar: false,
    totalPrize: 160000, payoutMethod: 'Paid immediately after match ends',
    payoutCondition: 'Paid upon successful match completion',
    gameId: 'ProGamer', currentRank: 'Platinum 1 (Lv. 62)',
    recentRecord: ['W', 'W', 'W', 'L', 'W'],
  },
  {
    id: '4', game: 'TEKKEN 8', gameImage: 'tekken8',
    title: 'Ranked Match Gathering', matchType: '1v1', isRanked: true,
    creator: 'TekkenMaster', creatorRank: 'Rage (Lv. 28)',
    winRate: '71%', wl: '28W 20L', stake: 30000,
    mode: 'Solo', format: '1 : 1',
    currentPlayers: 1, maxPlayers: 2,
    status: 'Recruiting', deadline: '2024.05.25 23:59',
    map: 'Random', entryFee: 10000, platform: 'PC', region: 'No Region Restriction',
    startMode: 'Immediately after match', bestOf: 3, randomChar: true,
    totalPrize: 100000, payoutMethod: 'Paid immediately after match ends',
    payoutCondition: 'Paid upon successful match completion',
    gameId: 'TekkenMaster', currentRank: 'Rage (Lv. 28)',
    recentRecord: ['W', 'W', 'L', 'W', 'W'],
  },
  {
    id: '5', game: 'StarCraft II', gameImage: 'sc2',
    title: 'StarCraft II High Ladder', matchType: '1v1', isRanked: true,
    creator: 'ProGamer', creatorRank: 'Master 1 (MMR 5421)',
    winRate: '60%', wl: '90W 18L', stake: 15000,
    mode: 'Solo', format: '1 : 1',
    currentPlayers: 1, maxPlayers: 2,
    status: 'Finished', deadline: '2024.05.24 23:59',
    map: 'Random', entryFee: 15000, platform: 'PC', region: 'Korea',
    startMode: 'Immediately after match', bestOf: 5, randomChar: false,
    totalPrize: 30000, payoutMethod: 'Paid immediately after match ends',
    payoutCondition: 'Paid upon successful match completion',
    gameId: 'ProGamer', currentRank: 'Master 1 (MMR 5421)',
    recentRecord: ['W', 'W', 'W', 'W', 'L'],
  },
  {
    id: '6', game: 'PUBG', gameImage: 'pubg',
    title: 'Squad Battle!', matchType: '4v4', isRanked: false,
    creator: 'ProGamer', creatorRank: 'Platinum 1 (Lv. 62)',
    winRate: '62%', wl: '128W 83L', stake: 20000,
    mode: 'Squad', format: '4 : 4',
    currentPlayers: 4, maxPlayers: 8,
    status: 'In Progress', deadline: '2024.05.25 23:59',
    map: 'Erangel', entryFee: 20000, platform: 'PC', region: 'Asia',
    startMode: 'Immediately after match', bestOf: 1, randomChar: false,
    totalPrize: 160000, payoutMethod: 'Paid immediately after match ends',
    payoutCondition: 'Paid upon successful match completion',
    gameId: 'ProGamer', currentRank: 'Platinum 1 (Lv. 62)',
    recentRecord: ['W', 'W', 'L', 'W', 'W'],
  },
  {
    id: '7', game: 'TEKKEN 8', gameImage: 'tekken8',
    title: 'Ranked Match Gathering', matchType: '1v1', isRanked: true,
    creator: 'ProGamer', creatorRank: 'Rage (Lv. 28)',
    winRate: '71%', wl: '25W 20L', stake: 15000,
    mode: 'Solo', format: '1 : 1',
    currentPlayers: 1, maxPlayers: 2,
    status: 'Recruiting', deadline: '2024.05.25 23:59',
    map: 'Random', entryFee: 10000, platform: 'PC', region: 'No Region Restriction',
    startMode: 'Immediately after match', bestOf: 3, randomChar: true,
    totalPrize: 30000, payoutMethod: 'Paid immediately after match ends',
    payoutCondition: 'Paid upon successful match completion',
    gameId: 'ProGamer', currentRank: 'Rage (Lv. 28)',
    recentRecord: ['W', 'W', 'L', 'W', 'W'],
  },
  {
    id: '8', game: 'StarCraft II', gameImage: 'sc2',
    title: 'StarCraft II High Ladder', matchType: '1v1', isRanked: true,
    creator: 'ProGamer', creatorRank: 'Master 1 (MMR 5421)',
    winRate: '60%', wl: '90W 18L', stake: 15000,
    mode: 'Solo', format: '1 : 1',
    currentPlayers: 1, maxPlayers: 2,
    status: 'Finished', deadline: '2024.05.24 23:59',
    map: 'Random', entryFee: 15000, platform: 'PC', region: 'Korea',
    startMode: 'Immediately after match', bestOf: 5, randomChar: false,
    totalPrize: 30000, payoutMethod: 'Paid immediately after match ends',
    payoutCondition: 'Paid upon successful match completion',
    gameId: 'ProGamer', currentRank: 'Master 1 (MMR 5421)',
    recentRecord: ['W', 'W', 'W', 'W', 'L'],
  },
];

export const CHAT_MESSAGES: ChatMessage[] = [
  { id: '1', user: 'System', avatar: 'S', time: '23:45', message: 'Anyone up for a match?' },
  { id: '2', user: 'BattleMaster', avatar: 'B', time: '23:45', message: "I'm in! Let's do this!" },
  { id: '3', user: 'No.1Player', avatar: 'N', time: '23:46', message: "What's the prize for winning?" },
  { id: '4', user: 'GamerKing', avatar: 'G', time: '23:46', message: 'I made a 10,000P match. Anyone interested?' },
  { id: '5', user: 'ChoiGamer', avatar: 'C', time: '23:47', message: 'Count me in!' },
  { id: '6', user: 'ProGamer', avatar: 'P', time: '23:48', message: "I've joined the match!" },
];

export const MATCH_RESULTS: MatchResult[] = [
  { opponent: 'PlayerA', opponentAvatar: 'PA', result: 'Win', score: '1:0', amount: 100000 },
  { opponent: 'PlayerB', opponentAvatar: 'PB', result: 'Loss', score: '0:2', amount: -100000 },
  { opponent: 'PlayerC', opponentAvatar: 'PC', result: 'Win', score: '2:0', amount: 200000 },
  { opponent: 'Player', opponentAvatar: 'PD', result: 'Win', score: '2:1', amount: 150000 },
];
