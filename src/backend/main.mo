import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Principal "mo:core/Principal";

actor {
  type ProjectStatus = {
    #draft;
    #processing;
    #complete;
  };

  type Project = {
    name : Text;
    style : Text;
    status : ProjectStatus;
    settings : Text;
    createdAt : Int;
    owner : Principal;
  };

  module Project {
    public func compare(project1 : Project, project2 : Project) : Order.Order {
      Text.compare(project1.name, project2.name);
    };
  };

  type ProjectInput = {
    name : Text;
    style : Text;
    settings : Text;
  };

  var nextProjectId = 0;

  let projects = Map.empty<Nat, Project>();

  func getExistingProject(projectId : Nat) : Project {
    switch (projects.get(projectId)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?project) { project };
    };
  };

  public shared ({ caller }) func createProject(input : ProjectInput) : async Nat {
    let projectId = nextProjectId;
    let project : Project = {
      input with
      status = #draft;
      createdAt = Time.now();
      owner = caller;
    };
    projects.add(projectId, project);
    nextProjectId += 1;
    projectId;
  };

  public shared ({ caller }) func updateProjectStatus(projectId : Nat, projectStatus : ProjectStatus) : async () {
    let project = getExistingProject(projectId);
    if (project.owner != caller) {
      Runtime.trap("Unauthorized");
    };
    let updatedProject = {
      project with
      status = projectStatus;
    };
    projects.add(projectId, updatedProject);
  };

  public shared ({ caller }) func deleteProject(projectId : Nat) : async () {
    let project = getExistingProject(projectId);
    if (project.owner != caller) {
      Runtime.trap("Unauthorized");
    };
    projects.remove(projectId);
  };

  public query ({ caller }) func getProject(projectId : Nat) : async Project {
    let project = getExistingProject(projectId);
    if (project.owner != caller) {
      Runtime.trap("Unauthorized");
    };
    project;
  };

  public query ({ caller }) func listProjects() : async [Project] {
    projects.values().toArray().filter(func(project) { project.owner == caller }).sort();
  };
};
