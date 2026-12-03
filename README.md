# BRIDDER Auto-Pool Website (React + Vite)

A responsive, single-page React website concept for BRIDDER, using the supplied BRIDDER logo and AutoPoolHub as a structural/content reference.

## Run locally

1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Open a terminal in the project folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

## Website sections

- BRIDDER branded navigation and hero
- Single income model statement: Auto Pool Income Only
- About BRIDDER
- 3-step auto-pool process
- 12 illustrative pool-level cards
- Income model clarification (no staking/referral/rank/trading/mining income)
- FAQ
- Wallet account connection preview
- Risk notice and footer

## Important project notes

- The supplied AutoPoolHub website was used as a reference for the general auto-pool concept and 12-level visual structure.
- BRIDDER is presented as having **auto-pool income only**. The site intentionally excludes staking, referral commissions, rank bonuses, mining, trading and other income streams.
- The 12 pool cards are illustrative and must be checked against BRIDDER's actual contract configuration.
- Pool entry amounts, payout rules, participant counts, cycle duration, token/USDT details, official network, contract address and audit details were not provided, so they are not invented in this template.
- The Connect Wallet button only requests account access from an injected wallet and displays the connected address/network. It does not call any BRIDDER contract or send transactions.
- No smart contract, backend, admin panel, live analytics or payment processing is included.
- Do not publish projected or guaranteed income claims. Add only contract-verified information and clear risk disclosures.
