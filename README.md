# Multisig Treasury Setup

A Node.js module and runnable demo for configuring a **2-of-3 multi-signature treasury account** on **Stellar Testnet**, adding cosigners, enforcing account thresholds, and submitting a transaction signed by two cosigners.

## Features
- Adds two additional Ed25519 cosigners with weight `1` each (3 total signers including master)
- Sets `masterWeight: 1`, `lowThreshold: 1`, `medThreshold: 2`, and `highThreshold: 2`
- Includes `spendWithTwoSigners()` helper demonstrating 2-of-3 transaction signing
- Built-in `--demo` mode that bootstraps and funds 3 Testnet accounts via Friendbot and runs the full workflow

## Project Structure
- `setup.js` — Multisig setup, 2-of-3 spend helper, and `--demo` runner
- `package.json` — Project dependencies

## Setup & Run
```bash
npm install
node setup.js --demo
```

## Module Exports
- `setupMultisig(treasurySecret, cosigner1Pub, cosigner2Pub)`
- `spendWithTwoSigners(treasuryPub, destination, amountXLM, signerASecret, signerBSecret)`
- `runDemo()`

## Network
- **Horizon:** `https://horizon-testnet.stellar.org`
- **Faucet:** `https://friendbot.stellar.org`
