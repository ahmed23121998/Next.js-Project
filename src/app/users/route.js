import { AllUsers} from "./data";

export async function GET() {
  return Response.json(AllUsers);
}

export async function POST(request) {
  const { name } = await request.json();
  const newUser = {
    id: AllUsers.length + 1,
    name: name,
    email: `${name}123@gmail.com`,
  };
  AllUsers.push(newUser);
  return new Response(json.stringify(newUser))
}

export async function DELETE(request) {
  const { id } = await request.json();
  const index = AllUsers.findIndex((user) => user.id === id);
  if (index !== -1) {
    AllUsers.splice(index, 1);
    return new Response("User deleted successfully", { status: 200 });
  } else {
    return new Response("User not found", { status: 404 });
  }
}

export async function Update(request) {
  const { id, name } = await request.json();
  const user = AllUsers.find((user) => user.id === id);
  if (user) {
    user.name = name;
    return new Response("User updated successfully", { status: 200 });
  } else {
    return new Response("User not found", { status: 404 });
  }
}

export async function PUT(request) {
  const { id, name } = await request.json();
  const user = AllUsers.find((user) => user.id === id);
  if (user) {
    user.name = name;
    return new Response("User updated successfully", { status: 200 });
  } else {
    return new Response("User not found", { status: 404 });
  }
}