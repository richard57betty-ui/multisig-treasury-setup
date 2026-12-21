# 06. Multisig Treasury Setup

> **Status:** Incomplete / Starter Project (Intentional TODOs for developers to complete)  
> **Network:** Stellar Testnet (`https://horizon-testnet.stellar.org`)  
> **Faucet:** `https://friendbot.stellar.org?addr=<PUBLIC_KEY>`

## Overview
Configures a Stellar account as a 2-of-3 multi-signature treasury vault on Testnet.

## Project Structure
- `setup.js`
- `package.json`

## Setup & Run
```bash
npm install
node setup.js
```

## Incomplete Parts / Known Issues (Developer Tasks)
Please inspect the codebase and resolve the following items to complete this project:

1. **Add second cosigner** — `setup.js`
   - Add a second `setOptions` operation registering `cosigner2Pub` with weight `1`.
2. **Set account thresholds** — `setup.js`
   - Set `lowThreshold: 1`, `medThreshold: 2`, and `highThreshold: 2` so spending requires 2 signatures.
3. **Add CLI runner & Friendbot bootstrapping** — `setup.js`
   - Create and fund the 3 keypairs on Testnet when run with `--demo`.
4. **Add 2-of-3 spend demo** — `setup.js`
   - Build a payment transaction, sign it with 2 of 3 signers, and verify failure with only 1 signature.

## Optional Stretch Goals
- Export unsigned XDR for offline hardware/air-gapped cosigning
