import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy GenomeVault
  console.log("\nDeploying GenomeVault...");
  const GenomeVault = await ethers.getContractFactory("GenomeVault");
  const genomeVault = await GenomeVault.deploy();
  await genomeVault.waitForDeployment();
  const genomeVaultAddress = await genomeVault.getAddress();
  console.log("GenomeVault deployed to:", genomeVaultAddress);

  // Deploy DataStorage
  console.log("\nDeploying DataStorage...");
  const DataStorage = await ethers.getContractFactory("DataStorage");
  const dataStorage = await DataStorage.deploy();
  await dataStorage.waitForDeployment();
  const dataStorageAddress = await dataStorage.getAddress();
  console.log("DataStorage deployed to:", dataStorageAddress);

  // Deploy AnalysisEngine
  console.log("\nDeploying AnalysisEngine...");
  const AnalysisEngine = await ethers.getContractFactory("AnalysisEngine");
  const analysisEngine = await AnalysisEngine.deploy();
  await analysisEngine.waitForDeployment();
  const analysisEngineAddress = await analysisEngine.getAddress();
  console.log("AnalysisEngine deployed to:", analysisEngineAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("GENOME_VAULT:", genomeVaultAddress);
  console.log("DATA_STORAGE:", dataStorageAddress);
  console.log("ANALYSIS_ENGINE:", analysisEngineAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`GENOME_VAULT_ADDRESS=${genomeVaultAddress}`);
  console.log(`DATA_STORAGE_ADDRESS=${dataStorageAddress}`);
  console.log(`ANALYSIS_ENGINE_ADDRESS=${analysisEngineAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });