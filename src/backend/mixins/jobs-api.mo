import JobsLib "../lib/jobs";
import JobTypes "../types/jobs";
import Set "mo:core/Set";

mixin (appliedJobs : Set.Set<Text>) {
  public query func getJobs() : async [JobTypes.JobListing] {
    JobsLib.getJobs();
  };

  public shared ({ caller = _ }) func applyJob(jobId : Text) : async () {
    appliedJobs.add(jobId);
  };
};
