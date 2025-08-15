import { UserDetailContext } from "@context/UserDetailContext";


const CreateUser=useMutation(api.users.CreateUser);

// after we get the user data after login
//inside your signin function
const user= userInfo();
await CreateUser({
    name:user?.name,
    email:user?.email,
    picture:user?.picture,
    uid:uuid4()
})

if (typeof window !== undefined) 
{
    localStorage.setItem('user', JSON.stringify(user))
    
}

//npm install uuid4
setUserDetail(userIndo?.data);
