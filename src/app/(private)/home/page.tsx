'use client';

import React, { useEffect, useState, Suspense } from 'react';

import Post from '@/components/posts/Post';
import { withAuth } from '@/components/auth/withAuth';
import PostSkeletonList from '@/components/posts/PostSkeletonList';
import { api } from '@/lib/utils';
import { PostType } from '@/types/Types';

import { useInView } from 'react-intersection-observer';
import CrearPost from '@/components/posts/CrearPost';

function Home() {
  const [posts, setPosts] = useState<PostType[]>([]);
  const [ref, inView] = useInView();

  const fetchPosts = async () => {
    try {
      const res = await api.get('/api/posts/latest/5');
      setPosts((posts) => [...posts, ...res.data.data]);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (inView) {
      fetchPosts();
    }
  }, [inView]); // Sin dependencias

  const postList = React.useMemo(() => {
    return posts.map((post, index) => <Post key={index} {...post} />);
  }, [posts]);

  return (
    <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
      <div className="tablet:mx-10 laptop:mx-20 flex flex-col items-center gap-15 xl:gap-10">
        <div className="flex w-full flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xl font-bold">Home</p>
          <CrearPost />
        </div>

        <Suspense fallback={<PostSkeletonList count={5} />}>
          <div className="mt-8 flex w-full flex-col items-center gap-2">
            {postList}
          </div>
        </Suspense>

        <div
          id="main_landing"
          className="flex h-full min-h-screen w-full flex-col items-center justify-center"
          ref={ref}
        >
          <span className="loading loading-spinner loading-xl"></span>
        </div>
      </div>
    </div>
  );
}

export default withAuth(Home);
