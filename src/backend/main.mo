import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
  };

  type Complaint = {
    id : Text;
    description : Text;
    isResolved : Bool;
    submittedBy : Principal;
  };

  type Plantation = {
    id : Text;
    location : Text;
    numTrees : Nat;
    numFruitTrees : Nat;
    rewardClaimed : Bool;
    submittedBy : Principal;
  };

  type RainwaterHarvesting = {
    id : Text;
    description : Text;
    rewardClaimed : Bool;
    submittedBy : Principal;
  };

  type SolarScheme = {
    id : Text;
    description : Text;
    rewardClaimed : Bool;
    submittedBy : Principal;
  };

  var complaintIdCounter = 0;
  var plantationIdCounter = 0;
  var harvestingIdCounter = 0;
  var solarIdCounter = 0;

  let complaints = Map.empty<Text, Complaint>();
  let plantations = Map.empty<Text, Plantation>();
  let harvestings = Map.empty<Text, RainwaterHarvesting>();
  let solarSchemes = Map.empty<Text, SolarScheme>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func submitComplaint(description : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit complaints");
    };

    if (description.size() < 10) {
      Runtime.trap("Complaint description must be at least 10 characters long");
    };

    let complaintId = complaintIdCounter.toText();
    complaintIdCounter += 1;

    let complaint : Complaint = {
      id = complaintId;
      description;
      isResolved = false;
      submittedBy = caller;
    };

    complaints.add(complaintId, complaint);
    complaintId;
  };

  public shared ({ caller }) func resolveComplaint(complaintId : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can resolve complaints");
    };

    switch (complaints.get(complaintId)) {
      case (null) {
        Runtime.trap("Complaint not found");
      };
      case (?complaint) {
        let updatedComplaint = {
          id = complaint.id;
          description = complaint.description;
          isResolved = true;
          submittedBy = complaint.submittedBy;
        };
        complaints.add(complaintId, updatedComplaint);
      };
    };
  };

  public query ({ caller }) func getComplaints() : async [Complaint] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view complaints");
    };

    let allComplaints = complaints.values().toArray();

    if (AccessControl.isAdmin(accessControlState, caller)) {
      allComplaints;
    } else {
      allComplaints.filter<Complaint>(func(c) { c.submittedBy == caller });
    };
  };

  public shared ({ caller }) func submitPlantation(location : Text, numTrees : Nat, numFruitTrees : Nat) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit plantations");
    };

    if (numTrees < 10 or numFruitTrees < 5) {
      Runtime.trap("Minimum 10 trees and 5 fruit trees must be planted");
    };

    let plantationId = plantationIdCounter.toText();
    plantationIdCounter += 1;

    let plantation : Plantation = {
      id = plantationId;
      location;
      numTrees;
      numFruitTrees;
      rewardClaimed = false;
      submittedBy = caller;
    };

    plantations.add(plantationId, plantation);
    plantationId;
  };

  public shared ({ caller }) func claimTreeReward(plantationId : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can claim rewards");
    };

    switch (plantations.get(plantationId)) {
      case (null) {
        Runtime.trap("Plantation not found");
      };
      case (?plantation) {
        if (plantation.submittedBy != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only claim rewards for your own plantations");
        };

        if (plantation.rewardClaimed) {
          Runtime.trap("Reward already claimed for this plantation");
        };

        let updatedPlantation = {
          id = plantation.id;
          location = plantation.location;
          numTrees = plantation.numTrees;
          numFruitTrees = plantation.numFruitTrees;
          rewardClaimed = true;
          submittedBy = plantation.submittedBy;
        };
        plantations.add(plantationId, updatedPlantation);
      };
    };

    "Cash rewards will be provided through separate reimbursement process.";
  };

  public query ({ caller }) func getPlantations() : async [Plantation] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view plantations");
    };

    let allPlantations = plantations.values().toArray();

    if (AccessControl.isAdmin(accessControlState, caller)) {
      allPlantations;
    } else {
      allPlantations.filter<Plantation>(func(p) { p.submittedBy == caller });
    };
  };

  public shared ({ caller }) func submitHarvesting(description : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit harvesting entries");
    };

    if (description.size() < 10) {
      Runtime.trap("Harvesting description must be at least 10 characters long");
    };

    let harvestingId = harvestingIdCounter.toText();
    harvestingIdCounter += 1;

    let harvesting : RainwaterHarvesting = {
      id = harvestingId;
      description;
      rewardClaimed = false;
      submittedBy = caller;
    };

    harvestings.add(harvestingId, harvesting);
    harvestingId;
  };

  public shared ({ caller }) func claimHarvestingReward(harvestingId : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can claim rewards");
    };

    switch (harvestings.get(harvestingId)) {
      case (null) {
        Runtime.trap("Harvesting entry not found");
      };
      case (?harvesting) {
        if (harvesting.submittedBy != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only claim rewards for your own harvesting entries");
        };

        if (harvesting.rewardClaimed) {
          Runtime.trap("Reward already claimed for this harvesting work");
        };

        let updatedHarvesting = {
          id = harvesting.id;
          description = harvesting.description;
          rewardClaimed = true;
          submittedBy = harvesting.submittedBy;
        };
        harvestings.add(harvestingId, updatedHarvesting);
      };
    };

    "Cash rewards will be provided through separate reimbursement process.";
  };

  public query ({ caller }) func getHarvestings() : async [RainwaterHarvesting] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view harvesting entries");
    };

    let allHarvestings = harvestings.values().toArray();

    if (AccessControl.isAdmin(accessControlState, caller)) {
      allHarvestings;
    } else {
      allHarvestings.filter<RainwaterHarvesting>(func(h) { h.submittedBy == caller });
    };
  };

  public shared ({ caller }) func submitSolar(description : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit solar schemes");
    };

    if (description.size() < 10) {
      Runtime.trap("Solar scheme description must be at least 10 characters long");
    };

    let solarId = solarIdCounter.toText();
    solarIdCounter += 1;

    let solarScheme : SolarScheme = {
      id = solarId;
      description;
      rewardClaimed = false;
      submittedBy = caller;
    };

    solarSchemes.add(solarId, solarScheme);
    solarId;
  };

  public shared ({ caller }) func claimSolarReward(solarId : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can claim rewards");
    };

    switch (solarSchemes.get(solarId)) {
      case (null) {
        Runtime.trap("Solar scheme entry not found");
      };
      case (?solarScheme) {
        if (solarScheme.submittedBy != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only claim rewards for your own solar schemes");
        };

        if (solarScheme.rewardClaimed) {
          Runtime.trap("Reward already claimed for this solar scheme");
        };

        let updatedSolarScheme = {
          id = solarScheme.id;
          description = solarScheme.description;
          rewardClaimed = true;
          submittedBy = solarScheme.submittedBy;
        };
        solarSchemes.add(solarId, updatedSolarScheme);
      };
    };

    "Cash rewards will be provided through separate reimbursement process.";
  };

  public query ({ caller }) func getSolarSchemes() : async [SolarScheme] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view solar schemes");
    };

    let allSolarSchemes = solarSchemes.values().toArray();

    if (AccessControl.isAdmin(accessControlState, caller)) {
      allSolarSchemes;
    } else {
      allSolarSchemes.filter<SolarScheme>(func(s) { s.submittedBy == caller });
    };
  };

  public shared ({ caller }) func addData(id : Text, blob : Storage.ExternalBlob, name : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can add data");
    };
  };
};
