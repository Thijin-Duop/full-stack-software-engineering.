
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const thijin: CohortMember = {
  name: "Thijin Simon Duop",
  location: "Kakuma, Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Master TypeScript and JavaScript",
    "Build useful technology solutions",
    "Grow my digital marketing skills"
  ],
  githubUrl: "https://github.com/thijinsimon44-hub"
};

function introduce(member: CohortMember): string {
  return `Hello everyone! My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}. You can find me on GitHub: ${member.githubUrl}`;
}

console.log(introduce(thijin));
