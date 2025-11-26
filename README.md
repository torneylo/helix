# EncryptedGenomics

Genomic data analysis platform with full confidentiality. Researchers can analyze without accessing personal genetic data.

## Description

EncryptedGenomics enables genomic data analysis where genetic data remains encrypted during research.

## Features

- Encrypted genomic data storage
- Private genetic marker analysis
- Confidential database comparison
- Encrypted disease risk determination
- Private health recommendations
- Public decryption for user

## Setup

```bash
npm install
npm run compile
npm run deploy
```

## Structure

```
EncryptedGenomics/
├── genomics/
│   ├── GenomeVault.sol
│   ├── AnalysisEngine.sol
│   └── RiskCalculator.sol
├── deploy/
├── test/
└── app/
```

## Contracts

- **GenomeVault** - Main genome storage
- **AnalysisEngine** - Encrypted analysis
- **RiskCalculator** - Private risk calculations

## Tech

- Zama FHEVM v0.9
- Hardhat
- React

MIT


