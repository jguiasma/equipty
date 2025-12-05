import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { TeamCard } from '@/components/teams/TeamCard';
import { useApp } from '@/context/AppContext';
import { Helmet } from 'react-helmet-async';

const Teams = () => {
  const { teams } = useApp();

  const rankedTeams = useMemo(() => {
    return [...teams]
      .sort((a, b) => b.points - a.points)
      .map((team, index) => ({ team, rank: index + 1 }));
  }, [teams]);

  return (
    <>
      <Helmet>
        <title>Équipes - Challenge Arena</title>
        <meta name="description" content="Découvrez toutes les équipes participant au défi étudiant. Consultez leurs membres, points et badges." />
      </Helmet>
      <Layout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Users className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold gradient-text">
                Équipes
              </h1>
              <p className="text-muted-foreground">
                {teams.length} équipes en compétition
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rankedTeams.map(({ team, rank }) => (
            <TeamCard key={team.id} team={team} rank={rank} />
          ))}
        </div>
      </Layout>
    </>
  );
};

export default Teams;
