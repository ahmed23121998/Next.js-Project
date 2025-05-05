import React from "react";
import { auth } from "../auth";

async function Contant() {
  const user = await auth();

return (
    <>
    {(user)?<h1 className="text-2xl font-bold text-center mt-4">
            Hello {user.user.name}
        </h1>:<h1 className="text-2xl font-bold text-center mt-4">
            Please Login to see the content
        </h1>}
        
    </>
);
}

export default Contant;
