/* Chip-Backed Finance Observatory: page script.
   Data come from observatory-data.json, fetched at every visit. If that file
   cannot be loaded (e.g. the page is opened as file://), the SEED snapshot
   below is shown with a visible notice. The snapshot is generated from the
   JSON by `python3 update_seed.py` (the watch workflow runs it), so do not
   edit it by hand. */

/* SEED:BEGIN */
const SEED = {
 "snapshot": "2026-12-21",
 "deals": [
  {
   "date": "2023-08",
   "name": "CoreWeave — first GPU-collateralized debt facility (Magnetar, Blackstone)",
   "type": "GPU-backed loan",
   "amount": "2,300 M",
   "terms": "First use of Nvidia H100 hardware as loan collateral; template for the neocloud financing model",
   "status": "Closed",
   "ver": "REPORTED",
   "src": "Reuters, 08/2023",
   "id": "d211406c9c5"
  },
  {
   "date": "2023-10",
   "name": "Crusoe — USD 200m loan backed by Nvidia H100 GPUs (Upper90)",
   "type": "GPU-backed loan",
   "amount": "200 M",
   "terms": "Early GPU-collateralised loan to buy Nvidia H100 GPUs for Crusoe's cloud; the chips are reported to be the collateral, with repayment over three and a half years.",
   "status": "Reported",
   "src": "DatacenterDynamics, 10/2023",
   "ver": "REPORTED",
   "collateral": "gpu-lien",
   "amount_musd": 200,
   "amount_kind": "committed",
   "lenders": "Upper90",
   "maturity": "3.5 years",
   "gpu_generation": "Nvidia H100",
   "announced": "2023-10",
   "url": "https://www.datacenterdynamics.com/en/news/gas-burner-crusoe-borrows-200-million-to-buy-nvidia-gpus/",
   "outlet": "datacenterdynamics.com",
   "id": "dca870eb7bf"
  },
  {
   "date": "2024-05-17",
   "name": "CoreWeave DDTL 2.0 — USD 7.5bn debt facility (Blackstone, Magnetar)",
   "type": "GPU-backed loan",
   "amount": "7,500 M",
   "terms": "Private debt facility led by Blackstone, with Magnetar as co-lead and participants including Coatue, Carlyle, CDPQ, DigitalBridge and BlackRock, to expand CoreWeave's cloud infrastructure for contracted customers. Collateral terms not stated in the announcement.",
   "status": "Closed",
   "src": "Blackstone / CoreWeave press release, 05/2024",
   "ver": "REPORTED",
   "amount_musd": 7500,
   "amount_kind": "committed",
   "lenders": "Blackstone, Magnetar (co-leads)",
   "announced": "2024-05-17",
   "url": "https://www.blackstone.com/news/press/coreweave-secures-7-5-billion-debt-financing-facility-led-by-blackstone-and-magnetar/",
   "outlet": "blackstone.com",
   "id": "d52b899cf8b"
  },
  {
   "date": "2024-06",
   "name": "Lambda Labs GPU-backed ABS (via Macquarie)",
   "type": "Securitization",
   "amount": "~500 M",
   "terms": "Early GPU-backed ABS; residual values of ~50% after 3 years reportedly assumed",
   "status": "Outstanding",
   "ver": "REPORTED",
   "src": "Press reports, 2024–2026",
   "id": "dd03bc3c133"
  },
  {
   "date": "2025-06",
   "name": "xAI senior secured notes + term loans (Morgan Stanley-led)",
   "type": "Bond / Loan",
   "amount": "5,000 M",
   "terms": "USD 3bn 5y senior secured notes at 12.5% + 2×1bn loans; price talk widened on lukewarm demand",
   "status": "Notes redeemed early 03/2026",
   "ver": "VERIFIED",
   "src": "Reuters; PitchBook LCD, 06/2025",
   "id": "deacf461abf"
  },
  {
   "date": "2025-07-28",
   "name": "CoreWeave DDTL 3.0 — USD 2.6bn GPU-backed loan for OpenAI contract (Morgan Stanley, MUFG)",
   "type": "GPU-backed loan",
   "amount": "2,600 M",
   "terms": "Delayed draw term loan signed 28/07/2025, mainly to finance GPU servers and related infrastructure for a customer contract (OpenAI, per the company release). Secured by substantially all assets of borrower CoreWeave Compute Acquisition Co. VII, LLC and a pledge of its equity; its obligations are guaranteed by CoreWeave, Inc.",
   "status": "Closed",
   "src": "CoreWeave 8-K, 31/07/2025",
   "ver": "VERIFIED",
   "collateral": "gpu-lien",
   "amount_musd": 2600,
   "amount_kind": "committed",
   "lenders": "Morgan Stanley, MUFG (joint leads), Goldman Sachs",
   "rate": "SOFR + 4.00%",
   "maturity": "21/08/2030",
   "announced": "2025-07-31",
   "closed": "2025-07-28",
   "url": "https://www.sec.gov/Archives/edgar/data/1769628/000176962825000033/crwv-20250728.htm",
   "outlet": "sec.gov",
   "id": "db7db82c355"
  },
  {
   "date": "2025-09",
   "name": "Nvidia — announced intent to invest in OpenAI",
   "type": "Vendor commitment",
   "amount": "up to 100,000 M",
   "terms": "Non-binding letter of intent tied to deployment of Nvidia systems",
   "status": "Announced (LOI)",
   "ver": "VERIFIED",
   "src": "Nvidia announcement, 22/09/2025",
   "id": "dd464c70856",
   "collateral": "none-or-unclear"
  },
  {
   "date": "2026-01",
   "name": "Apollo capital solution — Valor Compute Infrastructure (VCI) / xAI",
   "type": "Chip-lease SPV",
   "amount": "3,500 M",
   "terms": "Part of USD 5.4bn acquisition & triple-net lease of compute (incl. GB200) to xAI subsidiary; Nvidia anchor LP in VCI",
   "status": "Closed",
   "ver": "VERIFIED",
   "src": "Apollo press release, 07/01/2026",
   "id": "d86783e0f42"
  },
  {
   "date": "2026-02",
   "name": "Apollo loan #2 — Valor-arranged chip-lease vehicle / xAI",
   "type": "Chip-lease SPV",
   "amount": "~3,400 M",
   "terms": "Reported pricing near 9.5%; syndication expected",
   "status": "Reported near close",
   "ver": "REPORTED",
   "src": "The Information; Reuters, 09/02/2026",
   "id": "da6b1232933"
  },
  {
   "date": "2026-03",
   "name": "CoreWeave DDTL 4.0 — first investment-grade GPU-backed financing",
   "type": "GPU-backed loan",
   "amount": "8,500 M",
   "terms": "Delayed draw term loan; A3 (Moody's), non-recourse; first HPC infrastructure DDTL to reach investment grade. Secured by substantially all assets of the borrower and a pledge of its equity; mainly funds GPU servers and related infrastructure for a customer contract.",
   "status": "Closed",
   "ver": "VERIFIED",
   "src": "CoreWeave 8-K, 03/2026",
   "id": "dd336f40b33",
   "amount_musd": 8500,
   "rate": "SOFR + 2.25% (floating tranche); about 5.9% (fixed tranche)",
   "rating": "A3 (Moody's) / A (low) (DBRS)",
   "maturity": "31/03/2032",
   "url": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000129/crwv-20260330.htm",
   "collateral": "gpu-lien",
   "amount_kind": "committed",
   "outlet": "sec.gov"
  },
  {
   "date": "2026-05",
   "name": "CoreWeave DDTL 5.0 — first publicly syndicated GPU-backed financing",
   "type": "GPU-backed loan",
   "amount": "3,100 M",
   "terms": "First publicly syndicated HPC infrastructure-backed vehicle, enabling secondary market trading. Secured by substantially all assets of the borrower and a pledge of its equity; mainly funds GPU servers and related infrastructure for customer contracts; guaranteed by CoreWeave, Inc.",
   "status": "Closed",
   "ver": "VERIFIED",
   "src": "CoreWeave 8-K, 05/2026",
   "id": "ddf3423f471",
   "amount_musd": 3100,
   "rate": "SOFR + 4.50%",
   "maturity": "15/11/2031",
   "url": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000236/crwv-20260515.htm",
   "collateral": "gpu-lien",
   "amount_kind": "committed",
   "outlet": "sec.gov"
  },
  {
   "date": "2026-06",
   "name": "Duos Edge AI GPUaaS — USD 98m GPU equipment financing (GPU Finance Ltd)",
   "type": "GPU-backed loan",
   "amount": "98 M",
   "terms": "Three-year equipment financing for Nvidia B300 GPUs supplied by Super Micro; borrower Duos Edge AI GPUaaS, LLC; GPU Finance Ltd administrative and collateral agent; secured by the GPU equipment, with a pledge of the subsidiary's equity and a limited parent guaranty; 12.0% a year. Proceeds paid via escrow to the supplier. Duos sold the subsidiary on 30/09/2026 and the buyer settled about USD 87.8m of its debt.",
   "status": "Repaid",
   "ver": "VERIFIED",
   "src": "Duos Technologies 10-Q, 16/11/2026",
   "url": "https://www.sec.gov/Archives/edgar/data/1396536/000107997326001535/duos_10q-093026.htm",
   "outlet": "sec.gov",
   "collateral": "gpu-lien",
   "amount_musd": 98.1,
   "amount_kind": "committed",
   "lenders": "GPU Finance Ltd (agent)",
   "rate": "12.0%",
   "maturity": "3 years",
   "gpu_generation": "Nvidia B300",
   "vendor_role": "Super Micro supplier (escrow payee)",
   "announced": "2026-06",
   "id": "d7bf455308e"
  },
  {
   "date": "2026-06-01",
   "name": "IREN — USD 3.65bn investment-grade GPU financing for Microsoft contract (Goldman Sachs, JPMorgan)",
   "type": "GPU-backed loan",
   "amount": "3,650 M",
   "terms": "USD 2.10bn private placement notes and USD 1.55bn delayed draw term loan, borrowed by subsidiary IE US Hardware 3 LLC under agreements dated 29/05/2026. Secured on the GPUs and the contracted cash flows of IREN's AI cloud contract with Microsoft; funds 96% of USD 5.81bn of GPU spending together with customer prepayments.",
   "status": "Closed",
   "src": "IREN press release, 01/06/2026",
   "ver": "VERIFIED",
   "collateral": "gpu-lien",
   "amount_musd": 3650,
   "amount_kind": "committed",
   "lenders": "Goldman Sachs, JPMorgan (joint lead arrangers of the term loan)",
   "rate": "6.00% blended; term loan SOFR + 2.25%",
   "maturity": "Notes due 31/12/2031",
   "rating": "A (Fitch) / A (low) (DBRS)",
   "announced": "2026-06-01",
   "closed": "2026-06-01",
   "url": "https://www.globenewswire.com/news-release/2026/06/01/3304211/0/en/iren-closes-3-65bn-investment-grade-gpu-financing.html",
   "outlet": "globenewswire.com",
   "id": "d04bbcf3790"
  },
  {
   "date": "2026-08",
   "name": "CoreWeave DDTL 5.5 — GPU loan with renewal risk underwritten by lenders",
   "type": "GPU-backed loan",
   "amount": "2,600 M",
   "terms": "SOFR+5.50%, ~5y maturity vs ~3y average customer contracts: lenders underwrite GPU residual and re-leasing risk; Ba2/BB+; JPMorgan & MUFG; oversubscribed. Secured by substantially all assets of the borrower and a pledge of its equity; mainly funds GPU servers and related infrastructure for customer contracts; guaranteed by CoreWeave, Inc.",
   "status": "Closed 10/08/2026",
   "ver": "VERIFIED",
   "src": "CoreWeave 8-K, 10/08/2026",
   "id": "db6c25b44e2",
   "amount_musd": 2600,
   "rate": "SOFR + 5.50%",
   "rating": "Ba2 (Moody's) / BB+ (Fitch)",
   "maturity": "01/09/2031",
   "lenders": "JPMorgan, MUFG (arrangers)",
   "url": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000357/crwv-20260807.htm",
   "collateral": "gpu-lien",
   "amount_kind": "committed",
   "outlet": "sec.gov"
  },
  {
   "date": "2026-08-10",
   "name": "Nvidia — plan with six financial firms to mobilise over USD 500bn for AI compute financing",
   "type": "Vendor commitment",
   "amount": "over 500,000 M",
   "terms": "Memoranda of understanding with Apollo, BlackRock, Blackstone, Brookfield, Goldman Sachs and KKR to set up independent financing platforms for Nvidia customers, using third-party capital over time and subject to definitive agreements. Nvidia's CEO said on X that it has the option to backstop up to USD 125bn, or 25% of potential deals (Reuters, 10/08/2026). A framework, not a loan.",
   "status": "Announced (MoUs)",
   "ver": "VERIFIED",
   "src": "Nvidia press release, 10/08/2026",
   "id": "d28fc43191d",
   "collateral": "none-or-unclear",
   "announced": "2026-08-10",
   "outlet": "nvidianews.nvidia.com",
   "url": "https://nvidianews.nvidia.com/news/nvidia-partners-with-apollo-blackrock-blackstone-brookfield-goldman-sachs-and-kkr-to-establish-ai-compute-infrastructure-financing-platforms-to-mobilize-over-500-billion-of-third-party-capital",
   "vendor_role": "Nvidia organiser; optional backstop (CEO statement)",
   "sources": [
    {
     "outlet": "Yahoo Finance (Reuters)",
     "url": "https://finance.yahoo.com/technology/ai/articles/wall-street-giants-partner-nvidia-163441421.html",
     "date": "2026-08-10"
    }
   ]
  },
  {
   "date": "2026-08-25",
   "name": "OpenAI — USD 6.6bn GPU-backed loan (Goldman Sachs)",
   "type": "GPU-backed loan",
   "amount": "6,600 M",
   "terms": "GPU-backed debt facility of USD 6.6bn for OpenAI; lenders: Goldman Sachs; reported as in preparation, not closed.",
   "status": "In preparation",
   "ver": "REPORTED",
   "src": "9fin, 25/08/2026",
   "id": "d96ca8ebb2b",
   "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9jUk1VQXpYenh3NDB0b2RLMFY4ZUZiZnpIZUQ1WnhlelVVUFdqTTJJQThXZmZ4cDg2QmdfU21YZGRxMk13ZThkOHdXWW9CUHhsbS1xc3M2NnNYZ0lNQ0Fn?oc=5",
   "outlet": "9fin",
   "collateral": "gpu-lien",
   "amount_musd": 6600,
   "lenders": "Goldman Sachs",
   "announced": "2026-08-25"
  },
  {
   "date": "2026-08-27",
   "name": "Lambda — USD 926m GPU-backed term loan B (Morgan Stanley)",
   "type": "GPU-backed loan",
   "amount": "926 M",
   "terms": "Senior secured first-lien term loan B through a special purpose vehicle, priced 12/08/2026 and closed 27/08/2026, issued at 99.5%. Secured on the GPU servers it funds and their cash flows, for a committed deployment with an investment-grade customer. Separate from Lambda's USD 1bn debt financing reported on 28/08/2026.",
   "status": "Closed",
   "src": "Lambda press release (Business Wire), 27/08/2026",
   "ver": "VERIFIED",
   "collateral": "gpu-lien",
   "amount_musd": 926,
   "amount_kind": "committed",
   "lenders": "Morgan Stanley (lead arranger)",
   "rate": "SOFR + 3.00%",
   "maturity": "31/12/2030",
   "rating": "Baa2 (Moody's)",
   "announced": "2026-08-12",
   "closed": "2026-08-27",
   "url": "https://finance.yahoo.com/technology/ai/articles/lambda-closes-926-million-senior-200000756.html",
   "outlet": "finance.yahoo.com",
   "id": "d80da2fb725"
  },
  {
   "date": "2026-08-28",
   "name": "USD.AI — USD 100m GPU-backed loan (Bullish)",
   "type": "GPU-backed loan",
   "amount": "100 M",
   "terms": "GPU-backed debt facility of USD 100m for USD.AI; lenders: Bullish.",
   "status": "Announced",
   "ver": "REPORTED",
   "src": "The Defiant, 28/08/2026",
   "id": "d3c159ed291",
   "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxOQjZIM296NU5oTXRlNkFMeFBRX0Qtc2F5NDlhSlloUmgxcFRBb1c0QTRoZHh6UmNrN2ZESHNIdmNnUGRoamtEYnB4LW1pSnh6SnNNeW5TQVFMWTJkdUgzTXAyY1MzczJfbFpfY2RCR0NwRWc4Z3p0dnh6OHNDVThock5hLW1mUE9xUmxEUGk0UXRzR01Nd2c5Z20zeUJsQQ?oc=5",
   "outlet": "The Defiant",
   "sources": [
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxNbUxzZkIydUt4MzFxWHRKY1lKXzBpNHZuTl9xWUIzNXpxVE91U0s2STlwanZQaC1fTHp4RXVGSG5IMWZFNVhJaUNUdXJ3bmpFaWloVS0wNkRwYndVcUp3TFRHU0NIVGdYa1dtMmdOWkxOSE9MUDRMMl9KZkJlcGN4SnJGN19iZXlTRVJNM1ZVcThkSjZDWWl4WFdVNzJpSVFKNzFva2t4blNKeFU2THJWTE1WWHBPcVNQTlZVNXY0ZjR4QkE0N1VMN2JUV2dJTlZ5?oc=5",
     "date": "2026-08-28",
     "title": "Bullish provides USD.AI $100M stablecoin facility for GPU-backed lending"
    },
    {
     "outlet": "Crypto Briefing",
     "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBaQXRnRFBGcVhTVDk3MExIZjh1RDY2cXJfS0FZQ1J4bWp5YUhDazFDcy1BdmF4d1RscTZGdldsQWIwaVNTTVRkeU1QajdobGRwc3FqOGJRUlhkZ2xSZFBLbXlaYW1CMFhhajdlWVlmSHJHOTJyOGc?oc=5",
     "date": "2026-08-28",
     "title": "Bullish backs USD.AI with $100M in GPU-backed loan financing"
    },
    {
     "outlet": "Traders Union",
     "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxOV1JYTnhLV1Vsdy1fUWRZamhkQzUyQ0ctbkhhZmVMdHh3cVp1S0pIdy1SenVjTTNrLW9iekFvNGd4aEVleWxhU09LVXFscnlxaDl2THMwTWxaVnRpdmROTV9uMHltZC03M1NTdUNvaXRDQUhZb2RFRktZd0hDd0tFcWtyOWdjaHNNb1R3Rg?oc=5",
     "date": "2026-08-28",
     "title": "Bullish provides USD.AI with $100 million for AI chip-backed loans"
    },
    {
     "outlet": "Pluang",
     "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxQS0hQNFY3bWR1bFhMTFZYeGZtNWdCZ3NQekd0bjZCSmpNWjl2YU90amU0UkRYTXpsalplbk5tNmpld0I1YzVORWd6RnFTNW9mYms4LVFVMkdvLUxmMkFfck41Mkp1R2dTRjJxSlZTVUlOeGVwWXVEZmt5YkhtaFVMVDBDdGFWUTN3U1I3V0ZjRGRCdG03UWVz?oc=5",
     "date": "2026-08-28",
     "title": "Bullish backs USD.AI with $100M loan financing using NVIDIA GPUs as collateral"
    },
    {
     "outlet": "Bitcoin World",
     "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE95TFlwMF9pbmNTNDFlOFRFS2RHSXFkNnYxNGZscndQMzZOSFRnYjhILVJCTmlESXI1bzdjek41MUdGUUlGUzNRd3NoVlNMU2tUTXgwdzVWbjFUZzFNelZZTDNJWGJUQ1pac1kyX2hGdDhXVi1KeHc?oc=5",
     "date": "2026-08-28",
     "title": "Bullish Commits $100M To USD.AI For GPU-Backed Lending In AI Infrastructure Push"
    },
    {
     "outlet": "Cryptonews.net",
     "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1tb0poNFRwckdDUTVfWU52V1FaWTNKMV9Cb1dudTUtZG5aZ0F5VmYzVU1NOHF6MmZGUVlYNjVNak03UmY2cExFaFJqbTRDbDJRYU1GUGlSeE0?oc=5",
     "date": "2026-08-28",
     "title": "Bullish provides USD.AI $100M facility for GPU loans"
    },
    {
     "outlet": "crypto.news",
     "url": "https://news.google.com/rss/articles/CBMifEFVX3lxTE0tSDE3dmYyYm9IR2FHdTd6aDhiNGt3YmZqQWdOMXJWZWctU2hpdzNHZEFFdVYwYlBCV1N5OGxBNFl2c3hnX293eUdFaDZuWm9FZGJES3V3dmNDemZsbDNMZHYxRzdxU2dEcTJwU2ZtV2VqcnRLV0tRc21XRUU?oc=5",
     "date": "2026-08-28",
     "title": "Bullish provides USD.AI $100M facility for GPU loans"
    },
    {
     "outlet": "CryptoRank",
     "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOUGR4dlhBVkZmd3ltaGpIYWlQcmQ5YnBZb0RNMjhrN2doQ0RtcTlRSmhWc09tUVdIOWRFdGlndTF1a0xoLUU3eVo4SmZnOHJ3WWJwMlQ2bDJxWXZBcTI5NURQM012Q2VFSTdVdXVHdmlzQTlOajljeHU1dVpRODE2dklQeWs0bE5x?oc=5",
     "date": "2026-08-29",
     "title": "Bullish Backs USD.AI With $100M GPU Financing"
    },
    {
     "outlet": "forkast.news",
     "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxQZ3hjckpZRVFBXzlabjJYeTF0UWMwcEpMVzBGNUFCWFVDSVFIb2Y2S3JYRFpldzViT2FyRTBWdWlCb1lyTmdnQWlEYWpDT2U4SUxPdGJNM3ZIOXF2X2ZJWi1QV0R0TzNLalc4Ukw2djBpbXBYTjhpb0tnY3Y1REZjNmZ6SHNSN2RDaC1KWm1KUS1PbUZfTVFCMmE0WG9IOE4tTk1pUUctMzBpWUx3bHMwUEt3?oc=5",
     "date": "2026-08-29",
     "title": "Bullish Is Backing $100M in Stablecoin Loans Collateralized by GPUs. That’s a New Kind of RWA."
    },
    {
     "outlet": "Cryptonews.net",
     "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9ZNFhtdUdXek9kRzI3a3VGeFRwVEJxT0JfMi1EUnpxWGZCRmxITVJON2RybGhLSThtbHJYM3pUa08tUS1HcFZ4SGRsZ1U1YjBHQXdhdXZHYjU?oc=5",
     "date": "2026-08-30",
     "title": "Bullish Makes $100M AI Credit Bet With GPUs Serving as Collateral"
    },
    {
     "outlet": "Crowdfund Insider",
     "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPblZoTWtvZFFhTGJpeTZtMXQ3RXdmYlJBT3JwemMybTJlWUZ3Y3d0aEYxN18xeW1fWDNBaW83VVBCM1JOMElOakJ3emdXOVBJbng0dEJQdzlkYURsaUdWMVNmbG1GZlhDMllwRlNBT0d6OU1ZN2x0czRWRmxKYV9sNVk5VGluSUpNMGdzUFdOQjM5M3VOUVVLeDhfcUJUVVlJVExRNkRhUklVZTNRQlJR?oc=5",
     "date": "2026-09-01",
     "title": "Bullish Commits $100 Million To GPU-Backed AI Loans Via USD.AI"
    }
   ],
   "collateral": "gpu-lien",
   "amount_musd": 100,
   "amount_kind": "committed",
   "lenders": "Bullish",
   "announced": "2026-08-28"
  },
  {
   "date": "2026-08-28",
   "name": "Lambda — USD 1bn debt financing",
   "type": "Bond / Loan",
   "amount": "1,000 M",
   "terms": "Debt financing of USD 1bn for Lambda.",
   "status": "Closed",
   "ver": "REPORTED",
   "src": "Bloomberg, 28/08/2026",
   "id": "d17cf891b73",
   "url": "https://finance.yahoo.com/technology/ai/articles/nvidia-backed-lambda-inks-1-163700160.html",
   "outlet": "finance.yahoo.com",
   "sources": [
    {
     "outlet": "Crypto Briefing",
     "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE5MN1NGel9Va1k4cG1TYXpuVGNkbWl1V0RUbk1LcElxeU1sN1VESDVCZ2RoU3JhUm93Q1dMMTFUb0I3ZXdIakN3ZG42UEpSQ0poNVNfd1FFMnpwOVpUdVlhNkNKRGlPemh4ZktvdjF3Vzkzb2lmN2pBc2V5YWFEbFU?oc=5",
     "date": "2026-08-28",
     "title": "Lambda raises $1B in private debt for Nvidia chip collaboration with Microsoft"
    },
    {
     "outlet": "The Next Web",
     "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxPeU92ZVF2TlRsV3h0a0phZGVOZUdfQkRWVHRienkzdjhUVWg4RDVXOGh5ZTEzeGtvcmwxXzJxVURwNjE1V3p2XzRvYnU4UjRxYUN4TnpESXF4MFFQMXM5Y01sMlVvOGZ3LUxkWWZhWVY4WWdSeFRBaDdWUXY0TEw0WGhGcFlORGV0UVFUTmlMd005TnVQeVR3?oc=5",
     "date": "2026-08-28",
     "title": "Lambda inks $1B private debt for Nvidia chip deal"
    },
    {
     "outlet": "Bitcoin World",
     "url": "https://news.google.com/rss/articles/CBMifEFVX3lxTFBwSEJtYm1KYlJoN2dhaTU5MUp1YTRuTHhWcVozTkplNEJNUG9nOG5rUzdjd0d6M3dhT3ktcE1JUTdGekZWSE1ET1RCbmVnTEVKblZmQ04yajBkcFd2bzRXbkgtSWUzb09acWJhZFE1TWlVY0ZmWUxHM0k4RWM?oc=5",
     "date": "2026-08-28",
     "title": "Lambda Raises $1B In Private Debt To Fund Nvidia Chips For Microsoft"
    },
    {
     "outlet": "Pluang",
     "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPeVpsWWhPcWpyVlVkR01OVHB6blBfRWlDcVZTb1JGblRiVUtidC1JSEVrSlV5NEZDY0FibmhNU0EwdEZLVGtiZ1doN3dyYlJpNmI5RmtucjgxaVByV2F0TVdjNXhWVnhQdkxXaHFHVS14eDFfTlNWelhCRU05TlFKYko5MnUyUHJKY0lfeEt1WVdXN0c0Z1NLX0NFamI?oc=5",
     "date": "2026-08-28",
     "title": "Lambda raises $1B debt to buy Nvidia AI chips f..."
    },
    {
     "outlet": "finance.biggo.com",
     "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBqOGx6dG96YUFFTnJwazFlTzlSMVpIM2ZHX1poOVVsT1BaQjRnZzE1ZmlQYVBQY1Fnakl2TzBmaWljTTVuV2dNOUswRWtsY250T29sd1lMaXBURHUxQWg0U20weDRUWmoyOGEwekkxcG9FWm5vYkE?oc=5",
     "date": "2026-08-29",
     "title": "Lambda Raises $1 Billion in Private Debt to Fund Nvidia Chips for Microsoft Deal"
    },
    {
     "outlet": "datacenterdynamics.com",
     "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNaUR6N3FaZFJBbEg3Y01PU0JyLTF2bDNkcXhubW80bzVLY3lCVFJaeVF5aGdmelRwSXVSeUN4M2RXYzAtUm5QMzU2UnlleFRNaXo1Sk5jaklqRHZmN0t2WEpMQ0ZQa1YtS1d5VHJyX3FMQllGdFFyRS1JSWdpNWRRYjNHM0dJQmFMOXllaWw2ZDg5Z2ctaEtzZXd1QlVsV3dydVFVdFdNb0tGdw?oc=5",
     "date": "2026-09-01",
     "title": "Lambda secures $1bn private debt to purchase Nvidia GPUs - report"
    }
   ],
   "amount_musd": 1000,
   "amount_kind": "committed",
   "announced": "2026-08-28",
   "closed": "2026-08-28"
  },
  {
   "date": "2026-08-28",
   "name": "IREN — USD 2.4bn GPU-backed loan (Blue Owl)",
   "type": "GPU-backed loan",
   "amount": "2,400 M",
   "terms": "GPU-backed debt facility of USD 2.4bn for IREN; lenders: Blue Owl.",
   "status": "Announced",
   "ver": "REPORTED",
   "src": "Blue Owl press release, 28/08/2026",
   "id": "d17b578bcae",
   "url": "https://www.prnewswire.com/news-releases/blue-owl-managed-funds-lead-2-4-billion-ai-factory-financing-for-iren-302863057.html",
   "outlet": "prnewswire.com",
   "collateral": "gpu-lien",
   "amount_musd": 2400,
   "amount_kind": "committed",
   "lenders": "Blue Owl",
   "announced": "2026-08-28"
  },
  {
   "date": "2026-10-01",
   "name": "Sharon AI — USD 356m GPU-backed SPV debt facility (Goldman Sachs)",
   "type": "GPU-backed loan",
   "amount": "356 M",
   "terms": "Inaugural fixed-rate, committed, senior secured GPU-backed debt facility with Goldman Sachs and private credit funds. Secured over assets of SPVs, including the GPUs and the rights under the customer contracts; about USD 16.6m of issuance and discount costs. First of an expected series of GPU-backed financings.",
   "status": "Closed",
   "ver": "VERIFIED",
   "src": "SharonAI 10-Q and Q3 2026 results, 16/11/2026",
   "url": "https://www.sec.gov/Archives/edgar/data/2068385/000149315226052382/form10-q.htm",
   "outlet": "sec.gov",
   "collateral": "gpu-lien",
   "amount_musd": 356,
   "amount_kind": "committed",
   "lenders": "Goldman Sachs, private credit funds",
   "rate": "fixed (not disclosed)",
   "gpu_generation": "Nvidia B300 / GB300",
   "announced": "2026-10-01",
   "id": "d7dfcaebdc7"
  },
  {
   "date": "2026-11-01",
   "name": "Brookfield / Naver Cloud — USD 8bn GPU project loan (KB Kookmin Bank)",
   "type": "GPU-backed loan",
   "amount": "~8,000 M",
   "terms": "Planned syndicated loan of about KRW 10.7tn for a KRW 12.6tn AI computing project. A special purpose company set up by Brookfield is to own the GPUs and related infrastructure and supply computing to Naver Cloud under a long-term contract, whose cash flows repay the loan. KB Kookmin Bank won the arranging mandate (announced 01/11/2026); banks had reportedly submitted commitment letters by mid-December. No signing reported yet.",
   "status": "In preparation",
   "src": "Digital Today, 11/2026",
   "ver": "REPORTED",
   "amount_musd": 8000,
   "amount_kind": "up-to",
   "lenders": "KB Kookmin Bank (lead arranger); Shinhan, Hana, Woori, NH Investment & Securities reported as participants",
   "announced": "2026-11-01",
   "url": "https://www.digitaltoday.co.kr/en/view/122261/kb-kookmin-bank-arranges-south-koreas-first-gpu-financing-107-trillion-won-loan",
   "outlet": "digitaltoday.co.kr",
   "id": "d5d231f9f3b",
   "sources": [
    {
     "outlet": "Seoul Economic Daily",
     "url": "https://m.sedaily.com/article/20128120",
     "date": "2026-12-17"
    },
    {
     "outlet": "Dealroom",
     "url": "https://app.dealroom.co/news/note/brookfield-lands-korea-s-first-gpu-loan-at-8-02b-led-by-kb-kookmin-bank",
     "date": "2026-11"
    },
    {
     "outlet": "ThakiCloud blog",
     "url": "https://thakicloud.com/tech-blog/en/news/gpu-collateral-token-repayment/",
     "date": "2026-11-16"
    }
   ],
   "collateral": "spv-owned-leased"
  },
  {
   "date": "2026-11-13",
   "name": "Nvidia — USD 5.5bn debt financing",
   "type": "Bond / Loan",
   "amount": "5,500 M",
   "terms": "Debt financing of USD 5.5bn for Nvidia.",
   "status": "Reported",
   "ver": "REPORTED",
   "src": "Bloomberg, 13/11/2026",
   "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxNVFVjSW9xSzVCYWpzWHpsVWhKMW0ySUU0MkpLenE4WjVndWZPeGVtcVVDeW5hYXcxN05WdnNnRmtzck5ZVUZjTW04a3NmbDB2RWNzdjc4ZC10NEw5VGZkWFBqSzJicFhQQy1lX1ZzUGNydHhPR2RtQkM1c2t5MzZ0WlNLYVJwV3M5TS1ZRzQtVVpjTmZZczJUd2tMWENMQkkxZGhhclZFMGFPRU9YRjQ3LUl3QnNqcEpTRXpvRzhNM1lud0VtSlE?oc=5",
   "outlet": "Bloomberg",
   "sources": [
    {
     "outlet": "The Next Web",
     "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFAweGNaQ3ZVbDhjOUVVZm1Qc2Z5YnNwcUhVSXphNkU1UTJzenZYMHk4NkduMjdMLW5mOVlfNVFjXzJnLUdlU0psQU5JMmVtbzRVQ3N2dUtKdUI2TXlzSDczWHBld2J6VVUwWXBpUGJUTEUyLWNXX3c?oc=5",
     "date": "2026-11-13",
     "title": "Nscale’s IPO filing shows $5.5bn of debt and a bigger bet on Nvidia"
    },
    {
     "outlet": "Electronics Weekly",
     "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxOd0FjZXN4aVRSWTFLTFVMQUY2OXluanRLbEdLbXZ1VTh4NEFmWmN5YlJOX2xQbEZHcVpycHEtOW4yLWE0cEVpVTFkR3FWSWp1bTFOcVdzZG45VkxNcXF2bzI1bnRYdlg2N3Z1NUJuSm1qVkFZQlk5czlTS3ZoQXROVkNSdVl6ajhGYUo0Vg?oc=5",
     "date": "2026-11-16",
     "title": "Nscale debt mounts to $5.5bn"
    }
   ],
   "amount_musd": 5500,
   "announced": "2026-11-13",
   "id": "dee2743203a"
  },
  {
   "date": "2026-11-18",
   "name": "ChronoScale / OD1 JV — USD 74.7m GPU term loan (Macquarie)",
   "type": "GPU-backed loan",
   "amount": "74.7 M",
   "terms": "Term loan from Macquarie Equipment Capital (agent and sole lender) to OD1 JV Holdings, the ChronoScale/STN partnership holding the GPU Services Agreement; proceeds repay part of STN's existing Macquarie facility. 10% fixed, paid in kind, matures 90 days after closing; non-recourse to ChronoScale; secured by the partnership's assets, including its GPU assets.",
   "status": "Closed",
   "ver": "VERIFIED",
   "src": "ChronoScale 8-K and 8-K/A, 18/11/2026",
   "url": "https://www.sec.gov/Archives/edgar/data/1549084/000149315226053103/ex10-7.htm",
   "outlet": "sec.gov",
   "collateral": "gpu-lien",
   "amount_musd": 74.7,
   "amount_kind": "drawn",
   "lenders": "Macquarie Equipment Capital",
   "rate": "10% PIK",
   "maturity": "90 days",
   "announced": "2026-11-17",
   "closed": "2026-11-18",
   "id": "d31cf0477cb"
  },
  {
   "date": "2026-11-20",
   "name": "SpaceX — USD 44bn GPU lease financing (Apollo, Goldman Sachs)",
   "type": "Chip-lease SPV",
   "amount": "44,000 M",
   "terms": "Apollo-managed lessor buys Nvidia Vera Rubin GPU pods and related equipment and leases them to SpaceX under a master finance lease (schedules of about 5 years, starting on delivery in H1 2027). About USD 44bn of senior and subordinated notes priced, upsized from the USD 40bn commitment SpaceX disclosed on 26/10/2026; Goldman Sachs sole structuring agent. Press reports the largest tranche (A3 notes due 2033) at about 8.26%. The definitive master lease was signed on 01/12/2026: up to about USD 51.3bn of equipment, 15% of it prepaid by SpaceX, at an average rate of about 8.28% (8-K, 04/12/2026).",
   "status": "Lease signed",
   "ver": "VERIFIED",
   "src": "Apollo / Goldman Sachs press release, 20/11/2026; SpaceX 8-K, 26/10/2026",
   "url": "https://www.apollo.com/insights-news/pressreleases/2026/11/apollo-and-goldman-sachs-announce-pricing-of-44-billion-spacex-gpu-financing-3407671",
   "outlet": "apollo.com",
   "sources": [
    {
     "outlet": "BigGo Finance",
     "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9LQnA0TWhDdElJOXQxNHh3eEZKN0wwWXV0QVliY3JTLWhZaE9wRDV0ZmtRUDFwamdqNDBXZk0zZ3VoYkdfc00xSGdHSktWSnQ3b25CQ1ZZSElWV3VKRmphTm5Qb2dELUxHMHZsSXZZbmpYZWFENFE?oc=5",
     "date": "2026-11-20",
     "title": "Apollo, Goldman Price $44 Billion Chip-Backed Bond Deal for SpaceX"
    },
    {
     "outlet": "sec.gov",
     "url": "https://www.sec.gov/Archives/edgar/data/0001181412/000162828026077444/spcx-20261201.htm",
     "date": "2026-12-04",
     "title": "SpaceX 8-K: definitive Master Equipment Lease Agreement"
    }
   ],
   "collateral": "spv-owned-leased",
   "amount_musd": 44000,
   "amount_kind": "committed",
   "lenders": "Apollo, Goldman Sachs (anchors: BlackRock, GSAM, KKR-advised accounts)",
   "rate": "about 7.7–8.4% by tranche (reported)",
   "maturity": "2031–2033 notes; ~5-year lease schedules",
   "gpu_generation": "Nvidia Vera Rubin",
   "announced": "2026-10-26",
   "id": "d7a066cfefa"
  },
  {
   "date": "2026-11-30",
   "name": "Core Scientific — USD 1.125bn delayed-draw bridge credit facility",
   "type": "Bond / Loan",
   "amount": "1,125 M",
   "terms": "Delayed-draw bridge credit agreement for data-centre development (equipment, power deposits, real estate); USD 925m drawn on 23/11/2026; SOFR + 350 bp. Secured by data-centre assets generally, not a GPU-specific financing. Morgan Stanley Senior Funding agent; Morgan Stanley, Goldman Sachs and TD Securities joint lead arrangers.",
   "status": "Closed",
   "ver": "VERIFIED",
   "src": "Core Scientific 8-K, 30/11/2026",
   "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/novemberfinancingfacilit.htm",
   "outlet": "sec.gov",
   "collateral": "none-or-unclear",
   "amount_musd": 1125,
   "amount_kind": "committed",
   "lenders": "Morgan Stanley, Goldman Sachs, TD Securities",
   "rate": "SOFR + 3.50%",
   "announced": "2026-11-30",
   "closed": "2026-11-30",
   "id": "d74590cdb09"
  },
  {
   "date": "2026-12-09",
   "name": "Nvidia — up to USD 118bn of guarantees for partners’ data-centre projects",
   "type": "Vendor commitment",
   "amount": "up to 118,000 M",
   "terms": "Maximum gross exposure at 25/10/2026: USD 105.0bn for SB Energy (site for OpenAI; each guarantee takes effect when its lease starts), USD 9.5bn for power and GPU systems leased through two special-purpose entities, and USD 3.5bn for neocloud land, power and buildings. Triggered if a partner defaults; exposure falls as partners pay. No payments made to date. Vendor support, not a chip-backed loan.",
   "status": "Outstanding",
   "ver": "VERIFIED",
   "src": "Nvidia 10-Q, 09/12/2026",
   "url": "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm",
   "outlet": "sec.gov",
   "collateral": "none-or-unclear",
   "amount_musd": 118000,
   "amount_kind": "up-to",
   "vendor_role": "Nvidia guarantor",
   "announced": "2026-12-09",
   "id": "d23ac89e292"
  },
  {
   "date": "2026-12-11",
   "name": "CoreWeave DDTL 4.5 — USD 4.3bn GPU-backed loan tied to Meta contract (Morgan Stanley, MUFG)",
   "type": "GPU-backed loan",
   "amount": "4,300 M",
   "terms": "Delayed draw term loan, non-recourse apart from a limited parent guarantee; USD 4.347bn commitment per the 8-K, drawable until 30/09/2027. Secured by substantially all assets of the borrower, CoreWeave Financing DDTL IV-V, LLC, and a pledge of its equity; mainly funds GPU servers and related infrastructure for a customer contract (Meta, per press reports; not named in the filing). Marketed in November 2026 at up to USD 4.5bn.",
   "status": "Closed",
   "ver": "REPORTED",
   "src": "CoreWeave 8-K, 14/12/2026",
   "url": "https://www.sec.gov/Archives/edgar/data/0001769628/000176962826000496/crwv-20261211.htm",
   "outlet": "sec.gov",
   "sources": [
    {
     "outlet": "Bloomberg",
     "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNVTE2Qkx1bFd4MU1Nb3V6eFF5d25nUWptVmRibEtzZmZ0aFY3UmZreXphYldydGdRYmZrWU00VmpmeFdRa2lJOFdEeXoyZjlBQmNEUkNmdC1KNktRUVN3TEVJVkdnZkpJRno2MEloemppM0FMX0UtVlNHUEhzTHQzSlg1VEZ0VFJuMENhdy1iTVViYThJTGEzNWVpdzM5WTFVUm9NMUQ0elBtY0pDbl9XTGQySQ?oc=5",
     "date": "2026-11-25"
    },
    {
     "outlet": "The Defiant",
     "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxNQ29nLTliMEszVTRuU1JiWkpMa3dUc0RiNXhvbHRncTJqb1ZjWHJKSjBoVzRIbDhVTFhybFZ5Y2M3R3k3enRjRjB2a0ZldmFyV2NoVjYyUE4wanVCb3BMeHlmTVRkNTdhV19PNnJrdnRIelB5RUlBN3hfYkhVU0NCSFo4Y1ZTZ2FnV2l6emwzdFpIOUdlU3c?oc=5",
     "date": "2026-11-25",
     "title": "CoreWeave Banks Plan $4.5 Billion Meta-Tied Loan Sale"
    },
    {
     "outlet": "Quartz",
     "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9lVWRtcmNHNHFwUnNZUGFVYlFRTDVtRGhzRVR2QUtYTlIzVHRja3ZqUUx1WnVNS1d3bElaSFhrNk1XQm5Da016T1dvNUhsbTJLQ0NEYXRDUHVBRVBoR1V0NEN3bzh5eXdFMlZF?oc=5",
     "date": "2026-11-25",
     "title": "CoreWeave's banks are preparing to sell a $4.5 billion Meta-backed loan"
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQRHZ0MU1SM2gxUXg1MFJrZnJxMV8wOWQ3akR5dnFiUEh6aGFLVWtqeVpGNE5XMTNSZkZSYnhSemdLMmxHcXFOQ1N6VnY4bWJ0anNBN1B2OTg0bDluV1JVMVBfMTBPSzlkLS1BeDNwUkRfMjBhc3dEZWljOW9rNnM2b1BOQk1yX2MwTGVvX0tBV3BsNjRZVXY1clRJTmhLY0JkYXpjTEtSME9DUmhoWDlycW5DV0ZoSGVzT2FiZFAzUQ?oc=5",
     "date": "2026-11-25",
     "title": "CoreWeave taps Meta chip deal to back $4.5B loan sale: report"
    },
    {
     "outlet": "marketscreener.com",
     "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxNMjRXQ0RmUzdsTDgtVFRHRU5oRUhZcHZNYmkzeVNfdW1NSmhhZVR1dlloWHF3OWFLZE1KanJGTFdaLXNFMmFyZmxrU3Y0NXdERlF2ZkEwT0JCWDhWbV9sR2FlU1ZfTjNqVGtkQkdLNDJhakZxQnlNOHc2Z3NXLWpXdWs0TTV6YjRCOERHU2F0RDR1Q0NyRm8yM1RUc0EyZFRUTm1YOTNFX2RTcUszcS1weWRIRTlOZzlsek16cW0tVUctVkNsdG80enB3?oc=5",
     "date": "2026-11-25",
     "title": "CoreWeave's Banks to Sell $4.5 Billion Loan Next Week Secured by GPUs for Meta"
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxQbTVZd3RKTHBTTjY2cEdveHVHY1AwUFBybDJOZnI0emNNbGNiOXZZUjRUUHZWd3hYZDF6ZFUyWEdpMXFtczlXUzNlLVFzbER1czFwSS0zOVR3RG9QdU1tckZWVHJmT1FLTmF1dWdtejBUT0V5Y0V4X25kZ3cxb3ZCLVY2R2lNZ3dNVHlmTzJJTW03WEZwLUt6RXBvUzk0VGRGYVZ3LXpLV3YwWDh5RzU3Wld1MTM0QmNoUjQ4VXBkbTlXaEpkMFhhYlotMVFRRExJVHc?oc=5",
     "date": "2026-11-25",
     "title": "CoreWeave’s Bankers Reportedly Ready $4.5B GPU-Backed Loan Tied To Meta Deal"
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMi4AFBVV95cUxQNFV1bVZoLXBXTGw1NDhjdy1hRUVHUUlEdHhSUnBfSDhxMHFhbDF3Qk1jcXJlWEswQnhmemVzUFBqRDlESUFQMGhzOHhpdllzQVI4MUtWYVRwV1JoQ2pTWTFrMEdiQ2dqMFR3YXgxenJvOUZyZjQxZk5weDB3UExBSEdtWE5ab2J4MHZlQ3loSzhsMkJoTTZPazJJTlZyeWpMenYxRVZsdFczck5kNkFBNkRoNlBZNjQxVWJnWk14QWlGMGJCZkxVd0N0Zm1oNWdmdkNJSU5LNzJrNEpiRk1iRw?oc=5",
     "date": "2026-11-25",
     "title": "Coreweave’s Banks To Sell $4.5 Billion Meta-Tied Loan Next Week - Bloomberg News"
    },
    {
     "outlet": "Crypto News",
     "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxOUzFWa2kwX1pjakRlVFp1SElNdkxNdkJ0N0lob2ZBcVNlTjhxajNjWmhyb0FQVlRHa003dG5Wd0RMdzVLcDRyZFRicWN1UmkxN2pyZEo1N3FCc0ZFQjFoc0xudWxvcGViak8yTE16LW9iSlpOSDVVZ05ESFhNWHd0aWhUc3hxVDRvNnhjdHhUaXpwWHZBOE5z?oc=5",
     "date": "2026-11-26",
     "title": "Morgan Stanley and MUFG prepare $4.5 billion CoreWeave loan tied to Meta"
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxPZ3lwZGdoVTB6WnBtTjh6ZUJUZTZ1UkljTWcxNGxVVUJPU0ZhdU9YekVVQlR5dVAtLThxc3VQY1VWMWZpNlI1V1VrTUFVLUpFVFFTa1Q4SUNEbld1R3ZOSWRSb3I4Uk56N0NYanRZUDA1WVN0TlloSEs0U1ZxdXhhUFVSQ3hFcHc1OHB3RGVQdnZFREFPV1BJVlpRSVVZYXBNRVRyTkNRVWpfTm51SVBPRVNxNFdFZkxJcEM2MTE2WTBRWU9I?oc=5",
     "date": "2026-11-26",
     "title": "CoreWeave Seeks $4.5 Billion Meta-Backed Loan as Bond Yields Hit 18%"
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxNdzEzZUlsVno5Sl92RVdzZHJfSjg0RWJlTHVHdEQwRWM3SmJXRHFvNGt0Z05EYnZlbncwNWw0OG1IX0RDeF9YOWQxM3JaMEE5d0EwQkU0elVCNEpkTGN3OHRNa21JazB2RWRJNDdTcFppclREQ0R5SF9xTG1pbnctdFhoaXZ1a3F4Z1FtTTlNdjBQMzkwVVhnZlNTY2lKbTEwR2xZMDBxTTR4UkQyUEJBMnp5cXk5OEtRdmo1TEh3RQ?oc=5",
     "date": "2026-11-26",
     "title": "Morgan Stanley and MUFG Plan $4.5 Billion Loan for CoreWeave"
    },
    {
     "outlet": "PrimeXBT",
     "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxOXzVINTB3TDRFREw2cmNVUU05cDZldlJuemJFRDFYZmx1dEZ2QXBYeGNPSTZoeE5zSXlQM2F6elE1TXphZ0RBMVgyUGNjbGtQeHFfOEpnVVVwc29wMHdsRU9UZDFrQUFiS1hyamxwR3NUUkFHdU82LWJwcmxMTEZQN3JIUFYwd25nY1A0aHhpb0JTd0VFU2xGbXI4M1R6bFU?oc=5",
     "date": "2026-11-26",
     "title": "Morgan Stanley and MUFG prepare $4.5 billion CoreWeave loan tied to Meta"
    },
    {
     "outlet": "NeoTeo",
     "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxNcVN1R2p6RVc1bFpWTllJTjNPcjAzS01aaTBIWTMzWTNVUFFSZlJvNld3REd2d01qb3FlenBmV0FmRHdnSFMwNVhDWjlJSUlyY3JrQUxRT1FVWC1sTjE4cDRycGNyMkU1aVpuZGdLNzZ1LUlUc3pLRnNIMThwcEJFSm1POFE?oc=5",
     "date": "2026-11-28",
     "title": "CoreWeave’s reported $4.5 billion Meta-linked loan plan"
    },
    {
     "outlet": "Bloomberg",
     "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOTUtqQUNmUHVQTjV1VXMweE5WYlM2Si1FOURjdzQzN3ZSWTJFdGYzNlVqOUFmZmZGQTZfb00xUUF2RTdEOTlKTjM3WHhhTDVHeVBSUjBEbnV6Z2tlcU5ielU1bDgyNnNGRC1vSGtSY0Z4SHlxVS0xUkJLSVVRVXctMFhSUFlUY1dxU0NnSk9KcTFXSVVYM0JGNXJOUE9XNndCMnNiVDF3N0t1MTdad3JvcVV4SQ?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave Kicks Off Sale of $4.3 Billion Loan Tied to Meta"
    },
    {
     "outlet": "Bloomberg",
     "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxQMGQ2TmRta0N5Q2hjYk1KaFNIejJaUTBMbnYzVkF0US1QbkdxUGVGMTRSY0dhMmRDSGhhdFk1cF83NnlvUXFjcWJhaXhYWEd6cWhqVmVydm8xY2U3SzVqSDBYSUxBcTgzdDVQMGZkUzNiRWlMNWlHWmRqLUNVVWlpQlRhNlhFVkp2dWhUanJCZWRxUy04RzlsbUV3dEVINWp1dE1ldk1tbE5SMnJuUlVR?oc=5",
     "date": "2026-11-30",
     "title": "Watch CoreWeave Kicks Off Sale of $4.3 Billion Loan Tied to Meta"
    },
    {
     "outlet": "Bloomberg",
     "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxQUTBJZERkZm9iT19Gbk9aSDUtYXFpN2ZJMFV4MlJIZmxlLVFQZzJTaVJQVENSbXNhRUtFZElJWC1KU29pdXhXT3dZbFZuYXhLSHROYWxfRVRzMVJucU9MSlBQRS1yc0R1NnpDVDliN3BIY0IzU3c0UFdGTlBfX19FVTI2SHk2T2NTUElXY3Jjb0xWUXB3RTl2dXc5OGRDTTVnbGpLUzVwaw?oc=5",
     "date": "2026-11-30",
     "title": "Watch CoreWeave Launches $4.3 Billion Chip Loan for Meta"
    },
    {
     "outlet": "Dealroom",
     "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxNbVpyUlZwZjYwVU5FdXhIZHhsRDVKMGU4XzVETE5zTmp0RXdRbGREeXVoOHhZdG1xU0J6RGpKT3ZPcmhaNUoyUnU2aDZ0eFYzbldDM0FCUGF2NHk4X3h5dzI2a0dqcFAzLTl2ZWtZSVpvU0JKaW1QeTFrbXcySUQwZGNYYl8wVlFQMkEzdzJBUC1PUi1iQkE?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave launches $4.3B GPU-backed loan for Meta buildout"
    },
    {
     "outlet": "Crypto Briefing",
     "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1wMTRhYS1zTjkwN1NGYzRQaDhWdU1kclBtTlNzRVVoYklBQ3YtcjdOWUt1ZzBQTGN3RlJqQzNWd2h3SnpULUZkUWNHSV9EWlBTZVlGUEVMMnA2X0tDVDRBR2o4TXB6MThjLVBYdk1B?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave launches $4.3B GPU-backed loan ahead of Nov. 30 investor call"
    },
    {
     "outlet": "Yahoo Finance",
     "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxOOFhmOFZvVmNiWmJnQzZBaW1wV1BhUUNhZTdyd2R0d2xwajlNNXFlMXRFRnA4ZHhNNC04U1d6SEJiSW1sWnZySG5LMUdyS2JLb3FGWGZDRS1vb1ZxdHBTTllxLUtyNHk5MFllOHdYUmlDSjQ2TS05cndGdV9zSVYtQURUTUI1aS00WlUxTG55dkJmZVVueTItLTBUb2dCQVlURy1tQklRSEgwcV9SQkFN?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave seeks $4.3 billion loan tied to Meta contract"
    },
    {
     "outlet": "Proactive financial news",
     "url": "https://news.google.com/rss/articles/CBMi7AFBVV95cUxPeW80VnRsQ2xSSUVUaGE0QURMR1dYd2JURjdxZlA3QnAwbnBleDZDTjN1MEhzN3RZcnlHVDhzNnpzZW0tckVoRFROcWpDMGJIelNvcjdiNmh6eGFheU0xZ01td0NHbHhZMWs5a2xQcFp5Uk5lOXRaR2FrUENwVVdDREpZQ2I1eFl5VWIxNkZfcGVsSnZmWVhzdHBDVGhTLUZyNlJ4UTFMWGFteEdob096TUFpUjJRSEpBLU5MM0NJV294SmdIRkZ5cDh2VVNOdXRPd1RPNGxNbExwUDhVVlBVX3dxLVNIdVZxODlBMg?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave launches $4.3 billion Meta-backed loan with investment-grade rating expected"
    },
    {
     "outlet": "Moomoo",
     "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOdmoyN1FQVVFmRnMySnpqN3N1ODlHQjZsRW4xNW82TElNYUpCX2FqeHlVZlhncjRUNGFwb0FuTnRaem9mUzZKMXU4WmNzZFMzUXM1R0Q3U182MHo3VFlyOTFRMkprOHRhOUNGbnVMODdvV0dkaTJYV3BwOTN5OXZGaHNSeWo0UjZSQWhNR0xuUTlBWWMtMThxaDM3MA?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave Secures $4.3 Billion Loan Backed by Meta’s Long-Term Compute Agreement; Facility Expected to Receive Investment-Grade Rating"
    },
    {
     "outlet": "Quartz",
     "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE9fYWw4bURJcWJkclR2eW1mZDEweDNmVUdoWGRmMVBiMndMcDZvU0lxQzJtam5La3I1cFpGb0hTTFdxZE0zSTZpeHdudTdHVnQyRmhFXzNOVHJWcWx2a1VWcUk0UkNSbFdISTlHVi13?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave is selling a $4.3 billion AI chip loan tied to Meta contract"
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxOS1F3c1NOQkJIWmtXQnh1RXJBSHVLWXJsY19ab2J3eDVNRXNPdXhuM1dUSEd6ZDVzZ3dpUFBveTE4MVhaYmVPNTl6X0RJZzFoaWxvbHB1c3NiUlFXaUVITHVzUF83QUN1TTdibzBweVRIOUV5ZHNQMEl0YXlFT3Z6eVp6MmhBRFdXZnVkWWliSEFJOWtuLTJNazZ1ZjdNbGZLWllYWmRma2ZLMHB3Y2o5Q1hURTRyNjZPdUluNWpFLVpjcS1WRDlZ?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave Reportedly Launches $4.3B Loan Sale To Finance Nvidia GPUs"
    },
    {
     "outlet": "Investing.com",
     "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxQQUQ0V2NoNmNnbFRscWFJaDJOWHoxS3Nnaldnenp1WmlleUo2aXNnbkVLc282RVo3dFF4X2RQOThVZXhZeUlCYmZtLUJHdzc3NjliSEEwU0l0Nnl2SWFFdHRUMzNOV3JGZXNSTWRteWZiM1R2UHlRNFdQYmN3aC14eDhOZEFNOFNuaFpjUFFkMVhYUTJaUGlNakYzMVp5ZC1lWEk0N2p2ZGR5QTFTa0ZGeHJlY0xkZ2xPYUVLUkh2ZDk5dzEySXV4Y1RYa3JkVlV4U2c?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave seeks $4.3 billion loan to finance GPU infrastructure for Meta contract"
    },
    {
     "outlet": "Seeking Alpha",
     "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxOVU11NXA0NUNmWWlXdWg1am83ckw5S3hfZEY5UXVRLXBUMEpvbF9xbGtxazdrX01YUmFQWkNiWTFONW9lQkM2RzVFT2JhVEowdks3Skl0UjZNUGw5eHZONkZ1Q25mWWNPNVQ2bHF4UHNUZ2xsUFIxb1czZ1R3R2hEaVVYS0VsX0VBRE1EWDJmT2hTVldHWi1uTjE1WTBhN3R1dUdHMEhfSkwzdExF?oc=5",
     "date": "2026-11-30",
     "title": "Morgan Stanley, Mitsubishi UFJ begin syndicating $4.3B loan for CoreWeave (MS:NYSE)"
    },
    {
     "outlet": "Superpower Daily",
     "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxQR09UVmU3dHhlMUw5OTRPLVl2eEJzVDJNMS1VdEo2dlIydjN1U3plYVBrcURhLXJwdTdIVGNSMFNhcUVueWVXRTNia05yWXlOUkNtVHdGcThzTnJvSE5STV92NmMwY0JsdHY1R19IZnBEQkVUQjYyOWtNUnh3cHNUQXNiNXUyTmJEZkJyc3RjZS1qWjZtQTBkUW01NVdIS3c2MFRwTFEwN2ZXUE1Y?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave seeks $4.3 billion loan to fund computing infrastructure for Meta"
    },
    {
     "outlet": "BigGo Finance",
     "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE5MeHlFOG1rVG5QVXBCWGNPcElrR0JnQUxndnJoNmR1cXRDWUppMmNmcm1LTzRsVzVJLXI2OU0xVXBVZlJvSTAtX2dlWURiaGpWbWNNbWxsWnhHb1V5MGVmNTlWTm42bGlNUmd2Y0pLRktUNTZlOFE?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave Packages GPUs Into Standalone Entity as $4.3 Billion Syndicated Loan Aims for Investment-Grade Status on Meta Contract"
    },
    {
     "outlet": "Yahoo Finance",
     "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxOODZQZk1aQ2E3dDNBSzUwV2p1cEpzZjdIZUtuNXJiVHpMQUc5c0ItbmxiNVZPY3FSRkZCRldzR1F1Z19rVU5rMkFOYlV1VENHQU94SGJSMlZwVFZtbEZQa1MwMHlHQy1MNXZSSUM4Q3ZHeGtXaGQzb09nbTRVTGNYT19rUFNRNGpZc0FTN0JOTTl1LWl5NlE?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave Seeks $4.3 Billion Loan to Finance AI Infrastructure Supporting Meta Computing Contract"
    },
    {
     "outlet": "Yahoo Finance",
     "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxNbERGRmR2LVFUNkhiT0I0ZUo5ZUxrbEJJU0VBTTQ1UnFLTXRlY25Bck84dTBYMXoyWU1zREp3ZW82bkNMQmVPZW1EWE9DOU5RVm9TNV84MXhkbmRKYTI0WEhaTDBneEZXMUV4cEtvcWpyRkpXRmFmRUZna3N4TWE1SlRLM0RZMk8xT2RGYWNYMmtYb2ttYUtMM1EyRG9LZzdY?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave Reportedly Launches $4.3B Loan Sale To Finance Nvidia GPUs"
    },
    {
     "outlet": "PitchBook",
     "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxNQ0NFbDVJc2VCU0M2cFhZRm44d3lZeVRiaGJXY29PU2lnamhWRHBFNnUzbFZkVkZYU2kzOW1MUU1ZSHF2Y1MxcVhJT0twMjZGcXJsY3AzNjBIanl6Yk04NllQaUMwWHBXVkNZa0RJU0ZwSnMtUC1tbnFZUkQ1UVRLSm9vM0hIdDlYeXJYV0IzT0hSOW1K?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave launches $4.3B leveraged loan to finance GPUs"
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxOR3VsLTNBMHNsMUxJT29sMlJsaVBfaFlaZ2ZsR21RWVVMUHM4NlJmd2R6UC1qWXVmYVFSWjRNa2ZJTS1GZkxfQTBqR2VCSW5SWWhkTHNYNUtHeWhqZXJJSmJvdGJyZEdWQXRMd2N1M01PaFd1ZWRxcy1LVkRPV2ZxS3laNHp5Y1NJNzlDU18tSHFLX3pOX09WVm5iRkxSZnU5R052cnBWWnhyYlEtaV93VS1QdHhsSjJpWkhHRk9fdkcxWkdMb0FSSEI1NGhnclk?oc=5",
     "date": "2026-11-30",
     "title": "Morgan Stanley, Mitsubishi UFJ begin syndicating $4.3B loan for CoreWeave"
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMi4AFBVV95cUxOZHJZa3NSQW5EN1dZTERHWi1TVzU5UEg5M3kxZlV0Mkp5b25taVowUFdWUlkxQjF4NjNWcmJVbHZVSGdoYjFOVnluODNGOVE4Uk1iUUs0SWZvUWNwRXhzMnN1RG5wT09UblFveVdpNGl5LXFoZmtXLVFQWFJFOFlxYUdQdWhVaGVWZlZ6TVRaZ2NLM2tIM2l6V3g5RlBaQkpfcHdqMlNYTEs0U01iZG1hTi1ibTJVWHU5UTB2aW52MldBSTlLMWFld3VQQU92blA2QVFWTF9pM3BkY2pYTHk1ZA?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave kicks off sale of $4.3 billion chip loan tied to Meta - Bloomberg News"
    },
    {
     "outlet": "Moomoo",
     "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxNVlhqT2VycmpkV05TTXBhbVN2UkhHUG5VQ0EzUDl4eWdEVTRZWFExOUhGN0dxMzc1dFlnX0lHZHdrMzRZeGFjRzQ5WElmeTg4U2xDekQ1ZHVYWjBUUU5BblpiVDFFSElwTDdBSGNYU0RRMkdUa3JGVHFaSFh1ckhiTW8ydWtrMHVPaE9salp2TzdqWml6TjBsS0F1WW1kYngwWkpDbQ?oc=5",
     "date": "2026-11-30",
     "title": "Market Chatter: CoreWeave to Raise $4.3 Billion Through Loan Backed by Meta Contract"
    },
    {
     "outlet": "marketscreener.com",
     "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxOMzFJRUo5aWh5ekZ4LUYyd3lDc3VERGVma3Z4RW9yUGN6SE5IZVVRckEzUGhNODdDeUlDS2RMNHNmSDlmeV9LQkJ4M254SGxFMGxxQ1g0RVp2UjZWTnlDMU94ZjJDUnRRZHpmaDM0REdSakRlM19VYThMY0o4dzlGd0hmd1dsM3pvVUV0bkloTlZEMzhiS2ROc0VqLVZzYmtKSVhTcUE4T0pzYWtmZkVPdHJENHJyMGtaNW9KcA?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave to Raise $4.3 Billion Through Loan Backed by Meta Contract"
    },
    {
     "outlet": "Crypto Briefing",
     "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQWHJpMURySjgzeTV5OXFZMG1LaFBmQ3dPUUxESlRFUTY4TFl4TnpNNkc4QWNwTm9kb0tZZTI1dFp4MWFvVmF2czQ4azA2bUJ2ZFBfd3BwZ2ppdGdxSFlybW5TOVYyaG1DUW1WZXBaNnFsSmdxdjBHbDdPNnJzX2dHY2JXNEpCNHBKSllnQ2Q0YlQzQ2k0T01yMVVLMHgtMHM?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave launches $4.3B GPU financing loan, investor call set for Nov. 30"
    },
    {
     "outlet": "Traders Union",
     "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxPMjJsaU02VElYcjZvZlFHMnAtTU5mUGVkR0RYQmYtMGtNemwzVlEzMGVXTmpWY1FaWEFWQWZtYjJic0dydFZsVzNWS29RTnN6S01LRUhmakFTM2dFdEtwVGlRYTNwUmZJWFlacVhNak94c1VNS0lBNVBjZkI0cG44eklKVlcyZFViQi1iQjdibTJSMHFz?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave seeks $4.3 billion loan backed by Meta AI chip contract"
    },
    {
     "outlet": "The Business Times",
     "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNbTdqb3VnQ2E2aTZTMDJOY2tGN1VmRTJ4VjJLcFE1eW5RdUd2TV9sWk1RbXcyLWVDazlNOVUwTngwS0dlOHNXSHpaenowV1lmM0JjRXZ4X3p5d21qU2JkcDFydm9yX1N6VTQ4NGdkcURfSzZWdmFURFdpaG5VZ3ZDTWpaY1FxNElXU19pR1lZT0s5cHRXSk1CVDJoUzA?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave kicks off sale of US$4.3 billion loan tied to Meta"
    },
    {
     "outlet": "MLQ.ai",
     "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPaUphUjIxUURhdFJvSV9yVUxDb3VrRG8yaEl0TVo1Z24wMlV2Q3JjaGtUektEemNKQTF4NmMyWUJ0VjNsNXQ5Y3Jmcl9iMzZGYmkwRWxmcVdOR2x0dHNyS2ppUHhVazNqVFR3TjlYNWZ4eFZZQUpOVXlXeERRTlAyUTdoZUN1QzB5NGo3TkJ3?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave markets a $4.3 billion Meta-backed loan at SOFR plus 325"
    },
    {
     "outlet": "FourWeekMBA",
     "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxORmI0VjdLUHlTUW9KekhlaVFhTU1LcUNQZjkxY041M3dtQnVObzByRnNJb2I5U19mM1Foc0ZwSTB4a3hKQ2s3RGZJdDU3MktzdGQ0b3FCZHdIWU5veUdzNnc2X0ZXUm9ic2NRRWtqbjVQZXBnX2FpRUh6N2UyZDZjUVlnMlJaemtYNXo0?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave Launches $4.3B Meta GPU Loan at SOFR Plus 3.25%"
    },
    {
     "outlet": "TIKR.com",
     "url": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxON3JjMFNjU2MwV3FrWmtadzItbkNoU1E5aUdHcUhJcTc3RUw3UUc5THZnNnNvOHdWMGVlcTZzWnVtOURDZDRkMG1ZNVVKV2RzS3hheEtOcTM1MVRvaXVhNmtZcTNzQ2h2SkxzZHRGdnRUNTZvSW9ranZNTlhmeDZzTURBRVJpUnJuSjlWQ2dMZFFpNnBId2lsUk1tYWhianV6aGF6ZTdrOUZ3emdJLW9uUE00VzVNenJrZ0U2anE0ejh3UXo5NEQ2QTBmMWJhaTU0N1ZjSGdGQQ?oc=5",
     "date": "2026-11-30",
     "title": "CoreWeave Rises 5% on Cheaper $4.3 Billion Loan Backed by Its Meta Contract"
    }
   ],
   "collateral": "gpu-lien",
   "amount_musd": 4300,
   "amount_kind": "committed",
   "lenders": "Morgan Stanley, MUFG",
   "rate": "SOFR + 3.00%",
   "rating": "A- (Fitch) / Baa1 (Moody's) / A (low) (DBRS)",
   "announced": "2026-11-25",
   "id": "d35d0430eb0",
   "maturity": "11/12/2032",
   "closed": "2026-12-11"
  },
  {
   "date": "2026-12-11",
   "name": "Corvex — USD 38.25m GPU-backed loan, Series A (GPU Finance Ltd / USD.AI)",
   "type": "GPU-backed loan",
   "amount": "38.25 M",
   "terms": "First draw (Series A) under a Loan and Security Agreement dated 11/12/2026, funded into escrow on 14/12/2026; further series need the consent of the lenders and the borrower. Borrower: Corvex Duo LLC. Secured by substantially all of its assets, including GPU servers, related equipment and its customer contract, with a limited guaranty from Corvex Legacy Holdings, Inc. Mortgage-style amortisation; debt service coverage of at least 1.2x. Funds GPU servers for Corvex data centres.",
   "status": "Signed",
   "ver": "VERIFIED",
   "src": "Corvex 8-K, 17/12/2026",
   "url": "https://www.sec.gov/Archives/edgar/data/0001734750/000121390026130574/ea0315771-8k_corvex.htm",
   "outlet": "sec.gov",
   "collateral": "gpu-lien",
   "amount_musd": 38.25,
   "amount_kind": "committed",
   "lenders": "GPU Finance Ltd (subsidiary of the USD.AI Foundation), other lenders",
   "rate": "15.0%",
   "maturity": "3 years",
   "announced": "2026-12-17",
   "id": "d116885a714",
   "gpu_generation": "Nvidia B200 (per company announcement)"
  },
  {
   "date": "2026-12-17",
   "name": "Sharon AI — USD 400m GPU-backed loan (Brookfield)",
   "type": "GPU-backed loan",
   "amount": "up to 400 M",
   "terms": "Second GPU-backed facility, signed 17/12/2026 by an Australian subsidiary (SAI AU No. 2 Pty Ltd): Facility A up to USD 150m, Facility B up to USD 250m. Senior secured on substantially all assets of the borrower and its holding company, including the GPUs and customer contract cash flows. Net loan-to-value capped at 50%; monthly amortisation from January 2027; parent guarantee, released once conditions are met.",
   "status": "Signed",
   "ver": "VERIFIED",
   "src": "SharonAI 8-K, 18/12/2026",
   "url": "https://www.sec.gov/Archives/edgar/data/2068385/000149315226057289/0001493152-26-057289-index.htm",
   "outlet": "sec.gov",
   "sources": [
    {
     "outlet": "sec.gov",
     "url": "https://www.sec.gov/Archives/edgar/data/2068385/000149315226057289/0001493152-26-057289-index.htm",
     "date": "2026-12-18",
     "title": "SharonAI Holdings Inc."
    },
    {
     "outlet": "TradingView",
     "url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxOUjdFZEJZekE2aE5Fb29ZaUs4NzFnTUUxcGdmbWV5TDNaY0NXMTM0YnFJZC1kNHNITkwwb3Rxd2x3eXFEQjVSVmhsQjVjNWRjNHJ0T2Jfejh0X3hHR2ZoN0thZ1lGWDdQNlVxMkpQSXdsSnVsN1dSUFFZQl9ZZjFEQk51WTdQMUdLOW9Bd0FjWnp0bV82SkdZRWJxcUwzTlVPQURabHBReU9SNUk3QjFMTDAzSnJMOGVmek50WjFhTHZKandMX2tnOHhrMHQ4bWI2YU5F?oc=5",
     "date": "2026-12-18",
     "title": "SharonAI Secures Up to $400 Million in GPU-Backed Term Loans From Brookfield"
    },
    {
     "outlet": "AI Weekly",
     "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxNT2RWYVdaMWZtTFU5VWVRcjZfOTNkNk81enc1dlhJVlNaZzNrVDczbmtvSXJTVTlMeEVqSjktYXBaNGxxdVpUVHZRU1hQbjctdU1yYnVEemVWNjNjaUVLbDFMN01RU1RQZFl1LVJEUWhOMGs3Yk5IMUxXdndOV0ZDM0RDRVhVa1gyY2JDd2VpT3BpR284Sk5JbXdTam9Ha19zVGl1blZR?oc=5",
     "date": "2026-12-19",
     "title": "Sharon AI Raises $400M GPU-Backed Loan From Brookfield at 12.67%, Up From 9.95% in October"
    },
    {
     "outlet": "Pulse 2.0",
     "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxNVDZNZzRVeXBibFdyV0JRbzZLZkVEM2p0RU93WDhsNTdJSzFic21BLTF1TlBIai0wVDFwMmdjLVVoNi05eTdPaXljenJXNnMyOEpmbHg5ZmI5Z21sQmF2YWdZU0dVMnAxZ19DejM0WDIwNFozWkVMcWF5c3RJUUpReTBkZUJ1S3IzZDBIZnhxQzJVTXJt?oc=5",
     "date": "2026-12-21",
     "title": "Sharon AI Secures $400 Million GPU-Backed Debt Facility From Brookfield"
    }
   ],
   "collateral": "gpu-lien",
   "amount_musd": 400,
   "amount_kind": "up-to",
   "lenders": "Brookfield",
   "rate": "12.67% fixed",
   "maturity": "36 months from financial close",
   "announced": "2026-12-18",
   "id": "d5c7e4012d4"
  },
  {
   "date": "2026-12-17",
   "name": "Hyundai / HMG AI Factory — USD 1.3bn loan for about 20,000 GPUs (Korea Development Bank)",
   "type": "GPU-backed loan",
   "amount": "1,300 M",
   "terms": "Syndicated loan of KRW 1.7633tn, part of a KRW 2.2tn package including equity, for HMG AI Factory to buy about 20,000 GPUs used by Hyundai group companies. Project finance arranged by Korea Development Bank, which calls it Korea's first GPU financing. Repaid mainly from GPU usage contracts; the risk of falling GPU values is shared between Hyundai and the lenders. Rate and maturity not disclosed in the coverage read.",
   "status": "Signed",
   "ver": "REPORTED",
   "src": "Bloomberg, 17/12/2026",
   "url": "https://www.bloomberg.com/news/articles/2026-12-17/hyundai-motor-s-ai-project-secures-1-3-billion-loan-for-chips",
   "outlet": "bloomberg.com",
   "sources": [
    {
     "outlet": "shattered.io",
     "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxOdk1RZno2cUxONVNoTUtoMklQWlhzZ3dBZ3B2cW1qSDFyaFFPUkZ4WndVd2M4SlQ1SGNUVlYzUkRGNTk0RFRzaG9xM0Zwc1lVMkFxN25WNllZUUZGOUs0TE1TbFF1Y3RpeUktTHRITV9pUG9oTkN3c1JjenFxUXk1b05Fa1FOTDlLcUJGTw?oc=5",
     "date": "2026-12-17",
     "title": "Hyundai GPU Loan: $1.3B for 20,000 GPUs"
    },
    {
     "outlet": "Electric Vehicles",
     "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxQOU1oN0ZGd09KT1ZpMFc4U2Rja1VWZktWci1wVkZkSG1CR3RTcFQ3MXRoUG5RLXZxUm54SEhLck11LUwyUnpkYWMtcGZRSUZkeU5wQnJYb045STJ2YTZWN1dHTUZfRnhKTmZtWlF4MElYU0x0YzFlcTZrc3hsR1BRZkdkUlp6dWM3MnV4Yzl3VkFKVzUtR2ZDVkpKSGpyTXFsSGUtMTVPSU5GQQ?oc=5",
     "date": "2026-12-17",
     "title": "Hyundai Lands $1.3 Billion Loan to Buy 20,000 GPUs for Self-Driving AI"
    },
    {
     "outlet": "MLQ.ai",
     "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxOSW9FTERCX3dxdFZCX2xjTnFZdkV0ZFgwcWw5ZGF5Z0xhcmVnZXNWbExCS3dubk5GQjBMdW5fbnc3bUZ2RFZJaVpVSm5Ra0FvbkhMYUJXWGltOGlJS1lGeVA3aTl3c2t6V1k0Mm4zQmpvSnQwQURQaEVSM0pVejZINWQ4bEY0ZVE4aERFcEpLYkN4WmlK?oc=5",
     "date": "2026-12-17",
     "title": "Hyundai signs 2.2 trillion won financing for 20,000 GPUs, a Korean first"
    },
    {
     "outlet": "BigGo Finance",
     "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBFYnNzbFhxZF9ITGNsY2c5WXdSRlMtR3NUMmp3TzAxRTdYNmxKam9nWGExcHNUR0F3ZzlXQ3BST3ZjU1RSVlpKekhqMmhxNkxCM3NsdUd1UmdfcVlFb0NUUEFOZ0kxWE1sSjd1U0Y2RjB0SmVEV0E?oc=5",
     "date": "2026-12-18",
     "title": "South Korea's KDB Arranges 1.76 Trillion Won GPU Financing for Hyundai Motor Group's AI Infrastructure, a First for the Country"
    }
   ],
   "amount_musd": 1300,
   "amount_kind": "committed",
   "lenders": "Korea Development Bank (arranger), Advanced Strategic Industry Fund, private lenders",
   "announced": "2026-12-17",
   "id": "d4802cab547",
   "collateral": "spv-owned-leased"
  }
 ],
 "resale": [
  [
   "2023-Q1",
   30000
  ],
  [
   "2023-Q4",
   28000
  ],
  [
   "2024-Q2",
   26000
  ],
  [
   "2024-Q4",
   20000
  ],
  [
   "2025-Q2",
   15000
  ],
  [
   "2025-Q4",
   11000
  ],
  [
   "2026-Q2",
   8000
  ]
 ],
 "rental": [
  [
   "2024-Q1",
   8
  ],
  [
   "2024-Q3",
   6
  ],
  [
   "2025-Q1",
   4
  ],
  [
   "2025-Q3",
   2
  ],
  [
   "2025-Q4",
   1.5
  ],
  [
   "2026-Q1",
   2.35
  ]
 ],
 "events": [
  {
   "d": "2022-10",
   "t": "Nvidia H100 (Hopper) volume availability",
   "x": "The reference collateral generation of the first deal vintages.",
   "k": "vendor"
  },
  {
   "d": "2024-03",
   "t": "Nvidia announces Blackwell (GTC 2024)",
   "x": "First scheduled repricing signal for the Hopper installed base.",
   "k": "vendor"
  },
  {
   "d": "2024-06",
   "t": "Early GPU-backed ABS issuance",
   "x": "Securitization channel opens (reported).",
   "k": "fin"
  },
  {
   "d": "2025-H1",
   "t": "Blackwell (B200) volume shipments",
   "x": "Generation step realized; H100 secondary values and rental rates decline through the year.",
   "k": "vendor"
  },
  {
   "d": "2025-06",
   "t": "xAI USD 5bn secured notes and loans priced at 12.5%",
   "x": "Market pricing of borrower risk observable for the first time.",
   "k": "fin"
  },
  {
   "d": "2025-09",
   "t": "Nvidia announces intent to invest up to USD 100bn in OpenAI",
   "x": "Vendor circularity at ecosystem scale (non-binding LOI).",
   "k": "fin"
  },
  {
   "d": "2026-01",
   "t": "Apollo USD 3.5bn capital solution for VCI (Nvidia anchor LP)",
   "x": "Chip-lease SPV structure at scale; triple-net lease to xAI subsidiary.",
   "k": "fin"
  },
  {
   "d": "2026-02",
   "t": "Apollo ~USD 3.4bn second chip-lease loan (reported)",
   "x": "Total commitment ≈ USD 7bn; syndication expected.",
   "k": "fin"
  },
  {
   "d": "2026-27",
   "t": "Rubin generation (announced cadence)",
   "x": "Next scheduled repricing step for the installed base, expected on the vendor's announced annual rhythm.",
   "k": "vendor future"
  },
  {
   "d": "2027",
   "t": "2025–26 vintage seasoning",
   "x": "Lease renewals and realized collateral marks first confront underwriting assumptions at scale.",
   "k": "fin future"
  }
 ]
};
/* SEED:END */

let DEALS = SEED.deals, RESALE = SEED.resale, RENTAL = SEED.rental, EVENTS = SEED.events;
let META = { updated: SEED.snapshot + ' (embedded snapshot)' };

const $ = id => document.getElementById(id);

/* ═══════════ SAFE OUTPUT ═══════════
   Every data value is untrusted (feed headlines end up in the JSON):
   always pass it through esc() before putting it into innerHTML, and only
   link to http(s) URLs. tests/test_render.mjs checks both. */
const ESC_MAP = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ESC_MAP[c]);
const safeUrl = u => (typeof u === 'string' && /^https?:\/\//i.test(u)) ? u : null;
const link = (u, label) => {
  const s = safeUrl(u);
  return s ? `<a class="srclink" href="${esc(s)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` : '';
};
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
/* "2026-10-01" -> "1 Oct 2026", "2023-08" -> "Aug 2023"; anything else unchanged. */
function fmtDate(s){
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(s ?? ''));
  const mon = m && MONTHS[+m[2] - 1];
  if (!mon) return esc(s);
  return m[3] ? `${+m[3]} ${mon} ${m[1]}` : `${mon} ${m[1]}`;
}

/* ═══════════ LIVE DATA LOADING ═══════════ */
const DATA_URL = 'observatory-data.json';
async function loadData(manual){
  const btn = $('refresh-btn');
  if (manual && btn) btn.textContent = '↻ Checking…';
  const notice = $('data-notice');
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);   // never hang: fall back after 6s
    const r = await fetch(DATA_URL + '?t=' + Date.now(), { cache: 'no-store', signal: ctrl.signal });
    clearTimeout(timer);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    if (!d || typeof d !== 'object') throw new Error('bad data file');
    /* Take only well-formed parts: rows must be objects, series rows pairs. */
    const rows = (v, ok) => Array.isArray(v) ? v.filter(ok) : null;
    const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
    const isPair = x => Array.isArray(x) && x.length >= 2 && Number.isFinite(+x[1]);
    DEALS  = rows(d.deals, isObj)   ?? DEALS;
    RESALE = rows(d.resale, isPair) ?? RESALE;
    RENTAL = rows(d.rental, isPair) ?? RENTAL;
    EVENTS = rows(d.events, isObj)  ?? EVENTS;
    if (typeof d.updated === 'string') META.updated = d.updated;
    if (notice) notice.hidden = true;
    renderAll();
    if (manual && btn) btn.textContent = '✓ Up to date';
  } catch (e) {
    try { renderAll(); } catch (e2) {}
    if (notice) {
      notice.textContent = `The live data file could not be loaded, so this page shows an embedded snapshot from ${SEED.snapshot}. It may be out of date. Use "Check for updates" to try again.`;
      notice.hidden = false;
    }
    if (manual && btn) btn.textContent = '↻ Check for updates';
  }
  const u = $('updated');
  if (u) u.textContent = 'Data as of: ' + META.updated;
  if (manual && btn) setTimeout(() => btn.textContent = '↻ Check for updates', 2500);
}

/* ═══════════ RENDERING ═══════════ */
document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('on'));
  document.querySelectorAll('section').forEach(x => x.classList.remove('on'));
  b.classList.add('on'); $(b.dataset.s).classList.add('on');
  window.scrollTo({top:0});
}));
$('refresh-btn').addEventListener('click', () => loadData(true));

function sourceCell(d){
  let h = `<span class="tag ${d.ver==='VERIFIED'?'ver':(d.ver==='REPORTED'?'rep':'pend')}">${esc(d.ver)}</span>`
        + `<br><span class="srcline">${esc(d.src)}</span>`;
  if (safeUrl(d.url)) h += `<br>${link(d.url, 'Open source ↗')}`;
  const more = Array.isArray(d.sources) ? d.sources.filter(s => s && safeUrl(s.url)) : [];
  if (more.length) {
    h += `<details class="more"><summary>+${more.length} more source${more.length > 1 ? 's' : ''}</summary><ul>`
      + more.map(s => `<li>${link(s.url, s.outlet || 'source')} · ${fmtDate(s.date)}</li>`).join('')
      + `</ul></details>`;
  }
  return h;
}

/* Deals: only curator-flagged entries are part of the registry and its counts.
   The optional `collateral` field (set by the curator) says whether chips secure
   the debt. gpu-lien / spv-owned-leased are counted; contract-cashflows /
   none-or-unclear (vendor commitments, cloud contracts, corporate debt) are
   listed apart as related financings. Rows not yet classified are counted and
   reported as unclassified. */
const isCurated = d => d.ver === 'VERIFIED' || d.ver === 'REPORTED';
const COLLATERAL = {
  'gpu-lien': 'Secured by GPUs',
  'spv-owned-leased': 'Chips owned by SPV, leased out',
  'contract-cashflows': 'Backed by compute contracts, not chips',
  'none-or-unclear': 'No chip collateral shown',
};
const RELATED = new Set(['contract-cashflows', 'none-or-unclear']);
const isRelated = d => RELATED.has(d.collateral);
const isUnclassified = d => !Object.hasOwn(COLLATERAL, d.collateral ?? '');
const DETAIL_FIELDS = [['lenders', 'Lenders'], ['rate', 'Rate'], ['maturity', 'Maturity'], ['rating', 'Rating'],
  ['gpu_generation', 'Collateral GPUs'], ['vendor_role', 'Vendor role'], ['amount_kind', 'Amount is']];
function termsCell(d){
  let h = esc(d.terms);
  const kv = [];
  if (Object.hasOwn(COLLATERAL, d.collateral ?? '')) kv.push(['Collateral', COLLATERAL[d.collateral]]);
  for (const [k, label] of DETAIL_FIELDS) if (typeof d[k] === 'string' && d[k]) kv.push([label, d[k]]);
  if (kv.length) h += `<dl class="kv">${kv.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
  const evs = Array.isArray(d.events) ? d.events.filter(e => e && typeof e === 'object') : [];
  if (evs.length) {
    h += `<details class="more"><summary>${evs.length} later event${evs.length > 1 ? 's' : ''}</summary><ul>`
      + evs.map(e => `<li>${fmtDate(e.date)} · ${esc(e.kind)}: ${esc(e.note)}${safeUrl(e.url) ? ' ' + link(e.url, '↗') : ''}</li>`).join('')
      + `</ul></details>`;
  }
  return h;
}
const dealRow = d => `
    <tr><td class="amount">${fmtDate(d.date)}</td><td><b>${esc(d.name)}</b></td>
    <td><span class="tag type">${esc(d.type)}</span></td>
    <td class="amount">${esc(d.amount)}</td><td>${termsCell(d)}</td><td>${esc(d.status)}</td>
    <td>${sourceCell(d)}</td></tr>`;
const fmtBn = musd => musd >= 1000 ? `USD ${(musd / 1000).toLocaleString('en-US', {maximumFractionDigits: 1})}bn`
                                   : `USD ${Math.round(musd).toLocaleString('en-US')}m`;
let filter = "All";
function renderDeals(){
  const curated = DEALS.filter(isCurated);
  const counted = curated.filter(d => !isRelated(d));
  const related = curated.filter(isRelated);
  const pending = DEALS.filter(d => !isCurated(d));
  const types = ["All", ...new Set(counted.map(d => d.type))];
  if (!types.includes(filter)) filter = "All";
  $('deal-filters').innerHTML = types.map(t => `<button class="fbtn ${t===filter?'on':''}" data-type="${esc(t)}">${esc(t)}</button>`).join('');
  $('deal-rows').innerHTML = counted.filter(d => filter==="All" || d.type===filter).map(dealRow).join('');
  $('related-rows').innerHTML = related.map(dealRow).join('');
  $('related-count').textContent = related.length;
  $('related-wrap').style.display = related.length ? 'block' : 'none';
  $('pending-rows').innerHTML = pending.map(dealRow).join('');
  $('pending-count').textContent = pending.length;
  $('pending-wrap').style.display = pending.length ? 'block' : 'none';
  const nVer = counted.filter(d => d.ver === 'VERIFIED').length;
  const nUncl = counted.filter(isUnclassified).length;
  $('st-deals').textContent = counted.length;
  $('st-vol').textContent = `${nVer} verified · ${counted.length - nVer} reported`
    + (nUncl ? ` · ${nUncl} collateral not yet classified` : '')
    + (related.length ? ` · ${related.length} related, not counted` : '')
    + (pending.length ? ` · ${pending.length} unreviewed leads not counted` : '');
  /* Volume only from the numeric amount_musd field: display strings ("~500 M",
     "up to …") are not added up. */
  const sized = counted.filter(d => typeof d.amount_musd === 'number' && Number.isFinite(d.amount_musd) && d.amount_musd > 0);
  const total = sized.reduce((s, d) => s + d.amount_musd, 0);
  $('st-sum').textContent = sized.length
    ? `${fmtBn(total)} stated across ${sized.length} of ${counted.length} deals (headline amounts, not outstanding balances)`
    : '';
  $('st-events').textContent = EVENTS.length;
}
$('deal-filters').addEventListener('click', e => {
  const b = e.target.closest('.fbtn');
  if (!b) return;
  filter = b.dataset.type;
  renderDeals();
});

/* Charts (plain SVG). Points sit on a real time axis when every label is a
   period ("2024-Q2", "2025-H1", "2026-03", "2026"); otherwise they are spaced
   evenly. Even spacing of irregular quarters bends the slopes. */
function periodYears(label){
  const s = String(label ?? '');
  let m;
  if ((m = /^(\d{4})-Q([1-4])$/.exec(s))) return +m[1] + (+m[2] - 1) / 4;
  if ((m = /^(\d{4})-H([12])$/.exec(s))) return +m[1] + (+m[2] - 1) / 2;
  if ((m = /^(\d{4})-(\d{2})$/.exec(s)) && +m[2] >= 1 && +m[2] <= 12) return +m[1] + (+m[2] - 1) / 12;
  if ((m = /^(\d{4})$/.exec(s))) return +m[1];
  return null;
}
const pointSource = d => (d[2] && typeof d[2] === 'object' && typeof d[2].src === 'string') ? d[2] : null;
function lineChart(el, data, opts){
  const W=760,H=250,P={l:56,r:16,t:14,b:30};
  const ys=data.map(d=>+d[1]);
  const ymax=opts.ymax||Math.max(...ys)*1.1, ymin=0;
  const ts=data.map(d=>periodYears(d[0]));
  const timed=ts.every(t=>t!==null) && Math.max(...ts) > Math.min(...ts);
  const t0=Math.min(...ts), t1=Math.max(...ts);
  const X=i=>P.l+(W-P.l-P.r)*(timed ? (ts[i]-t0)/(t1-t0) : (data.length>1 ? i/(data.length-1) : 0));
  const Y=v=>P.t+(H-P.t-P.b)*(1-(+v-ymin)/(ymax-ymin));
  let g='';
  const steps=opts.gridSteps||5;
  for(let s=0;s<=steps;s++){const v=ymin+(ymax-ymin)*s/steps,y=Y(v);
    g+=`<line x1="${P.l}" y1="${y}" x2="${W-P.r}" y2="${y}" class="grid-line"/>`+
       `<text x="${P.l-8}" y="${y+3}" text-anchor="end">${opts.fmt(v)}</text>`;}
  let path='';
  data.forEach((d,i)=>{path+=(i?'L':'M')+X(i)+' '+Y(d[1])+' ';});
  let dots='',labels='';
  data.forEach((d,i)=>{const ps=pointSource(d);
    dots+=`<circle class="dot ${opts.cls}" cx="${X(i)}" cy="${Y(d[1])}" r="3.5">`
      +`<title>${esc(d[0])}: ${esc(d[1])}${ps ? ' · ' + esc(ps.src) : ''}</title></circle>`;
    labels+=`<text x="${X(i)}" y="${H-8}" text-anchor="${i===data.length-1?'end':'middle'}">${esc(d[0])}</text>`;});
  el.innerHTML=`<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.aria}">
    ${g}<path class="series ${opts.cls}" d="${path}"/>${dots}${labels}</svg>`;
}
/* Under each chart: the sources of its points, or a plain statement that they
   are not recorded yet. Series rows may be [label, value, {src, url, sku}]. */
function seriesSources(el, data){
  if (!el) return;
  const srcs = data.map(pointSource).filter(Boolean);
  if (!srcs.length) {
    el.textContent = 'Sources for individual points are not recorded yet: the series is compiled from published trackers and press analyses.';
    return;
  }
  const seen = new Set(), items = [];
  for (const s of srcs) {
    const k = s.src + '|' + (s.url || '');
    if (seen.has(k)) continue;
    seen.add(k);
    items.push(safeUrl(s.url) ? link(s.url, s.src) : esc(s.src));
  }
  el.innerHTML = `Sources (${srcs.length} of ${data.length} points): ${items.join(' · ')}`;
}
/* Overview stat computed from the resale series, so it can't drift from the data. */
function resaleStat(){
  const pts = RESALE.filter(d => Number.isFinite(+d[1]) && +d[1] > 0);
  if (pts.length < 2) { $('st-resale').textContent = '–'; return; }
  const a = pts[0], b = pts[pts.length - 1];
  const pct = Math.round((+b[1] / +a[1] - 1) * 100);
  $('st-resale').textContent = `≈ ${pct < 0 ? '−' : '+'}${Math.abs(pct)}%`;
  $('st-resale-label').textContent = `H100 resale value change, ${a[0]} → ${b[0]}`;
  const n = pts.filter(pointSource).length;
  $('st-resale-src').textContent = `USD ~${(+a[1]).toLocaleString('en-US')} → ~${(+b[1]).toLocaleString('en-US')} · `
    + (n ? `${n} of ${pts.length} points sourced` : 'press-compiled, point sources not yet recorded');
}
function renderAll(){
  renderDeals();
  resaleStat();
  lineChart($('chart-resale'), RESALE, {cls:'s-teal', ymax:32000, fmt:v=>(v/1000)+'k', gridSteps:4, aria:'H100 resale value series'});
  lineChart($('chart-rental'), RENTAL, {cls:'s-amber', ymax:9, fmt:v=>'$'+v.toFixed(0), gridSteps:3, aria:'H100 rental rate series'});
  seriesSources($('src-resale'), RESALE);
  seriesSources($('src-rental'), RENTAL);
  $('timeline').innerHTML = EVENTS.map(e => { const k = String(e.k ?? ''); return `
  <div class="ev ${k.includes('vendor')?'vendor':''} ${k.includes('future')?'future':''}">
    <div class="ev-date">${fmtDate(e.d)}${k.includes('future')?' · announced / expected':''}</div>
    <div class="ev-t">${esc(e.t)}</div>
    <div class="ev-x">${esc(e.x)}</div>
  </div>`; }).join('');
}
loadData(false);
