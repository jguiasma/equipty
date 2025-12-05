import { Layout } from '@/components/layout/Layout';
import { Leaderboard } from '@/components/leaderboard/Leaderboard';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Challenge Arena - Leaderboard en temps réel</title>
        <meta name="description" content="Suivez le classement en temps réel des équipes dans le défi étudiant. Points, niveaux, badges et progression." />
      </Helmet>
      <Layout>
        <Leaderboard />
      </Layout>
    </>
  );
};

export default Index;
