interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const barach: CohortMember = {
  name: "Barach Aduot Atem",
  location: "Kenya",
  goals: [
    "Learn full-stack software engineering",
    "Build useful technology solutions",
    "Use my technical skills to support my community",
  ],
  githubUrl: "https://github.com/Barach2001",
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(barach));
