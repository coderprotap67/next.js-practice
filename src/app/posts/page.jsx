// app/users/page.js

// async function getUsers() {
//   const res = await fetch('https://api.example.com/users');
//   return res.json();
// }

// export default async function Page() {
//   const users = await getUsers(); // সরাসরি কল করা যাচ্ছে

//   return (
//     <ul>
//       {users.map((user) => (
//         <li key={user.id}>{user.name}</li>
//       ))}
//     </ul>
//   );
// }


 const PostsPage = async() => {
   const res = await fetch ('http://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();
    if (!res.ok) {
        throw new Error('Failed to fetch posts');
    }
     return (
        <div>
            <h2>posts are comming soon:{posts.length}</h2>
        </div>
    );
 };

export default PostsPage;