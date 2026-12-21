const StellarSdk = require('@stellar/stellar-sdk');

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
const networkPassphrase = StellarSdk.Networks.TESTNET;

async function setupMultisig(treasurySecret, cosigner1Pub, cosigner2Pub) {
  const treasuryPair = StellarSdk.Keypair.fromSecret(treasurySecret);
  const acc = await server.loadAccount(treasuryPair.publicKey());

  // TODO(1): Add cosigner2Pub as well so there are 3 signers total with weight 1 each
  // TODO(2): Set lowThreshold: 1, medThreshold: 2, highThreshold: 2 (currently missing thresholds!)
  const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.setOptions({
      signer: { ed25519PublicKey: cosigner1Pub, weight: 1 }
    }))
    .setTimeout(180)
    .build();

  tx.sign(treasuryPair);
  const res = await server.submitTransaction(tx);
  console.log('Partial multisig updated:', res.hash);
}

// TODO(3): Add a CLI helper to generate & fund 3 testnet accounts via Friendbot and call setupMultisig
// TODO(4): Add a sample spend() function that collects 2 signatures before submitting
console.log('Import setupMultisig(treasurySecret, cosigner1Pub, cosigner2Pub) or finish the CLI runner.');
module.exports = { setupMultisig };
