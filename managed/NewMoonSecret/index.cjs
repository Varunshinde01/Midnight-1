"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewMoonSecretAbi = exports.circuits = void 0;
exports.circuits = ["proof_kernel.zk", "witness_verifier.zk"];
exports.NewMoonSecretAbi = {"contractName":"NewMoonSecret","version":"0.14.2","publicState":{"publicVerificationCount":"Uint<64>","lastVerifiedCommitment":"Bytes<32>","minComplianceScore":"Uint<64>"},"witnesses":{"getPrivateWitnessScore":"() => Uint<64>","getPrivateWitnessSalt":"() => Bytes<32>"},"circuits":[{"name":"verifyAndDisclose","params":[{"name":"thresholdScore","type":"Uint<64>"}],"returnType":"Boolean","disclosedFields":["isPassed","publicCommitment"]}],"keys":{"pk":"pk_NewMoonSecret.keys (SHA256: 967a073396922cb4...)","vk":"vk_NewMoonSecret.keys (SHA256: 07a0530676d1e882...)"}};
