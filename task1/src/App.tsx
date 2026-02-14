import UserCard from './UserCard';
import SkillList from './SkillList';
import type { User, Skill } from './types';

const App = () => {

  const user: User = {
    name: "Maksat",
    email: "maksat@mail.com",
    age: 21
  };

  const skills: Skill[] = [
    { id: 1, name: "React", level: "Beginner" },
    { id: 2, name: "TypeScript", level: "Intermediate" },
    { id: 3, name: "CSS", level: "Beginner" }
  ];

  return (
    <div>
      <UserCard user={user} isActive={true}>
        <p>Status: Active student</p>
      </UserCard>

      <SkillList skills={skills} />
    </div>
  );
};

export default App;