import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";

const Page = async () => {
  const users = await prisma.user.findMany();
  const posts = await prisma.post.findMany();
  const emails = users.map((user) => user.email);
  //console.log(users);
  return (
    <div>
      {emails.map((email) => (
        <div key={email}>{email}</div>
      ))}
      <br />
      {users.map(user => (
        <div key={user.id}>
          user name: {user.name}<br />
          user email: {user.email}<br />
          user password: {user.password}<br />
          user createdAt: {String(user.createdAt)}<br />
          {String(user.updatedAt)}<br />
          {posts.map(post => post.title)}<br />
          {posts.map(post => post.content)}<br />
          {posts.map(post => String(post.createdAt))}<br />
          {posts.map(post => String(post.updatedAt))}<br />
        </div>
      ))}
      <br />
      <Button>Click me</Button>
    </div>
  );
};

export default Page