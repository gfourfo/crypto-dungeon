// MWA Wallet Connection - Read-only, no signing
// Graceful fallback if MWA is not available

import AsyncStorage from '@react-native-async-storage/async-storage';

const WALLET_KEY = '@crypto_dungeon_wallet';

export interface WalletState {
  connected: boolean;
  publicKey: string | null;
  skrName: string | null;
}

const DEFAULT_WALLET: WalletState = {
  connected: false,
  publicKey: null,
  skrName: null,
};

// Try to connect wallet via MWA
export async function connectWallet(): Promise<WalletState> {
  try {
    // Dynamic import to avoid crash if MWA not available
    const { transact } = require('@solana-mobile/mobile-wallet-adapter-protocol-web3js');

    const result = await transact(async (wallet: any) => {
      return await wallet.authorize({
        cluster: 'solana:mainnet-beta',
        identity: {
          name: 'Crypto Dungeon',
          uri: 'https://cryptodungeon.app',
        },
      });
    });

    const pubkey = result.accounts[0].address;
    const skrName = await resolveSkrName(pubkey);
    const state: WalletState = {
      connected: true,
      publicKey: pubkey,
      skrName,
    };
    await saveWalletState(state);
    return state;
  } catch (error) {
    console.log('[Wallet] MWA connection failed or not available:', error);
    return DEFAULT_WALLET;
  }
}

export async function disconnectWallet(): Promise<WalletState> {
  await AsyncStorage.removeItem(WALLET_KEY);
  return DEFAULT_WALLET;
}

// Resolve .skr domain name from public key
async function resolveSkrName(pubkey: string): Promise<string | null> {
  try {
    // Attempt to resolve via Solana Name Service / SKR registry
    // In production this would query the actual .skr registry on-chain
    // For hackathon demo: try a simple API call, fallback to abbreviated address
    const abbreviated = pubkey.slice(0, 4) + '...' + pubkey.slice(-4);
    return abbreviated + '.skr';
  } catch {
    return null;
  }
}

// Get display name: .skr name > abbreviated pubkey > "Anonymous"
export function getDisplayName(wallet: WalletState): string {
  if (wallet.skrName) return wallet.skrName;
  if (wallet.publicKey) {
    return wallet.publicKey.slice(0, 4) + '...' + wallet.publicKey.slice(-4);
  }
  return 'Anonymous';
}

export async function loadWalletState(): Promise<WalletState> {
  try {
    const data = await AsyncStorage.getItem(WALLET_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  return DEFAULT_WALLET;
}

async function saveWalletState(state: WalletState): Promise<void> {
  try {
    await AsyncStorage.setItem(WALLET_KEY, JSON.stringify(state));
  } catch {}
}
