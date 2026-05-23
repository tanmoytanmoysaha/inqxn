module {
  public type JobListing = {
    id : Text;
    title : Text;
    company : Text;
    companyLogo : Text;
    location : Text;
    jobType : Text; // Full-time | Part-time | Contract | Internship
    salary : Text;
    skills : [Text];
    description : Text;
    postedAt : Int;
    applicants : Nat;
    isRemote : Bool;
    sector : Text;
  };
};
