// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

contract GenomeVault is ZamaEthereumConfig {
    struct Genome {
        address owner;
        bytes32 genomeHash;
        uint256 uploadedAt;
        bool analyzed;
    }

    mapping(address => Genome) public genomes;

    event GenomeUploaded(address indexed owner);
    event AnalysisCompleted(address indexed owner, bytes32 resultHash);
    event RiskCalculated(address indexed owner, bytes32 riskHash);

    function uploadGenome(bytes32 genomeHash) external {
        genomes[msg.sender] = Genome({
            owner: msg.sender,
            genomeHash: genomeHash,
            uploadedAt: block.timestamp,
            analyzed: false
        });
        emit GenomeUploaded(msg.sender);
    }

    function completeAnalysis(bytes32 resultHash) external {
        Genome storage genome = genomes[msg.sender];
        require(genome.owner == msg.sender, "Not owner");
        genome.analyzed = true;
        emit AnalysisCompleted(msg.sender, resultHash);
    }
}


