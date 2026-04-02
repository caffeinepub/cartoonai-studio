import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ProjectInput {
    name: string;
    style: string;
    settings: string;
}
export interface Project {
    status: ProjectStatus;
    owner: Principal;
    name: string;
    createdAt: bigint;
    style: string;
    settings: string;
}
export enum ProjectStatus {
    complete = "complete",
    processing = "processing",
    draft = "draft"
}
export interface backendInterface {
    createProject(input: ProjectInput): Promise<bigint>;
    deleteProject(projectId: bigint): Promise<void>;
    getProject(projectId: bigint): Promise<Project>;
    listProjects(): Promise<Array<Project>>;
    updateProjectStatus(projectId: bigint, projectStatus: ProjectStatus): Promise<void>;
}
