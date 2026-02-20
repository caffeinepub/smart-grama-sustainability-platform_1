import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface SolarScheme {
    id: string;
    rewardClaimed: boolean;
    submittedBy: Principal;
    description: string;
}
export interface RainwaterHarvesting {
    id: string;
    rewardClaimed: boolean;
    submittedBy: Principal;
    description: string;
}
export interface Plantation {
    id: string;
    rewardClaimed: boolean;
    submittedBy: Principal;
    numFruitTrees: bigint;
    numTrees: bigint;
    location: string;
}
export interface Complaint {
    id: string;
    submittedBy: Principal;
    description: string;
    isResolved: boolean;
}
export interface UserProfile {
    name: string;
    email: string;
    phone: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addData(id: string, blob: ExternalBlob, name: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    claimHarvestingReward(harvestingId: string): Promise<string>;
    claimSolarReward(solarId: string): Promise<string>;
    claimTreeReward(plantationId: string): Promise<string>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getComplaints(): Promise<Array<Complaint>>;
    getHarvestings(): Promise<Array<RainwaterHarvesting>>;
    getPlantations(): Promise<Array<Plantation>>;
    getSolarSchemes(): Promise<Array<SolarScheme>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    resolveComplaint(complaintId: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitComplaint(description: string): Promise<string>;
    submitHarvesting(description: string): Promise<string>;
    submitPlantation(location: string, numTrees: bigint, numFruitTrees: bigint): Promise<string>;
    submitSolar(description: string): Promise<string>;
}
