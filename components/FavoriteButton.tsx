"use client"

import { useState } from "react"

export function FavoriteButton() {
  const [liked, setLiked] = useState(false)

  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? "❤️ В избранном" : "🤍 В избранное"}
    </button>
  )
}

// гидратация






// import React, { useState, useEffect } from 'react';

// interface Post {
//   id: number;
//   title: string;
//   body: string;
// }

// export function PostList() {
//   const [posts, setPosts] = useState<Post[]>([]);
//   const [error, setError] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState<boolean>(true);

//   useEffect(() => {
//     async function getData() {
//       try {
//         setIsLoading(true);
//         const result = await fetch('https://typicode.com');

//         if (!result.ok) {
//           throw new Error('Ошибка загрузки');
//         }

//         const data: Post[] = await result.json();
//         setPosts(data.slice(0, 5));
//       } catch (err) {
//         setError(err instanceof Error ? err.message : 'Ошибка загрузки');
//       } finally {
//         setIsLoading(false);
//       }
//     }

//     getData();
//   }, []);

//   if (isLoading) return <p>Загрузка...</p>;
//   if (error) return <p>{error}</p>;

//   return (
//     <div>
//       {posts.map((post) => (
//         <div key={post.id}>
//           <h3>{post.title}</h3>
//           <p>{post.body}</p>
//         </div>
//       ))}
//     </div>
//   );
// }
