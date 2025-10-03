import React from 'react';
import HomeLayout from '../../components/layouts/HomeLayout';
import MainBanner from '../../components/organisms/MainBanner';
import FeaturedCourses from '../../components/organisms/FeaturedCourses';

const Home: React.FC = () => {
  return (
    <HomeLayout>
      <MainBanner />
      <FeaturedCourses />
    </HomeLayout>
  );
};

export default Home;