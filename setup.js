const StellarSdk = require('@stellar/stellar-sdk');

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
const networkPassphrase = StellarSdk.Networks.TESTNET;

async function fund(pub) {
  const res = await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(pub)}`);
  if (!res.ok) throw new Error('Friendbot failed for ' + pub);
}

async function setupMultisig(treasurySecret, cosigner1Pub, cosigner2Pub) {
  const treasuryPair = StellarSdk.Keypair.fromSecret(treasurySecret);
  const acc = await server.loadAccount(treasuryPair.publicKey());

  const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.setOptions({
      signer: { ed25519PublicKey: cosigner1Pub, weight: 1 }
    }))
    .addOperation(StellarSdk.Operation.setOptions({
      signer: { ed25519PublicKey: cosigner2Pub, weight: 1 },
      masterWeight: 1,
      lowThreshold: 1,
      medThreshold: 2,
      highThreshold: 2
    }))
    .setTimeout(180)
    .build();

  tx.sign(treasuryPair);
  const res = await server.submitTransaction(tx);
  console.log('2-of-3 multisig configured:', res.hash);
  return res;
}

async function spendWithTwoSigners(treasuryPub, destination, amountXLM, signerASecret, signerBSecret) {
  const acc = await server.loadAccount(treasuryPub);
  const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.payment({
      destination,
      asset: StellarSdk.Asset.native(),
      amount: String(amountXLM)
    }))
    .setTimeout(180)
    .build();

  tx.sign(StellarSdk.Keypair.fromSecret(signerASecret));
  tx.sign(StellarSdk.Keypair.fromSecret(signerBSecret));
  return server.submitTransaction(tx);
}

async function runDemo() {
  const treasury = StellarSdk.Keypair.random();
  const s1 = StellarSdk.Keypair.random();
  const s2 = StellarSdk.Keypair.random();
  console.log('Funding 3 testnet accounts...');
  await fund(treasury.publicKey());
  await fund(s1.publicKey());
  await fund(s2.publicKey());

  await setupMultisig(treasury.secret(), s1.publicKey(), s2.publicKey());
  const spendRes = await spendWithTwoSigners(treasury.publicKey(), s2.publicKey(), '15', treasury.secret(), s1.publicKey());
  console.log('2-of-3 multisig spend succeeded:', spendRes.hash);
}

if (require.main === module && process.argv.includes('--demo')) {
  runDemo().catch(console.error);
}

module.exports = { setupMultisig, spendWithTwoSigners, runDemo };
