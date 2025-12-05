import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ChallengeCard } from '@/components/challenges/ChallengeCard';
import { useApp } from '@/context/AppContext';
import { Helmet } from 'react-helmet-async';

const Challenges = () => {
  const { challenges } = useApp();

  const activeChallenges = challenges.filter(c => c.status === 'active');
  const completedChallenges = challenges.filter(c => c.status !== 'active');

  return (
    <>
      <Helmet>
        <title>Défis - Challenge Arena</title>
        <meta name="description" content="Découvrez les défis actifs et complétés. Gagnez des points en relevant les challenges!" />
      </Helmet>
      <Layout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-neon-pink flex items-center justify-center">
              <Target className="h-6 w-6 text-secondary-foreground" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold gradient-text">
                Défis
              </h1>
              <p className="text-muted-foreground">
                {activeChallenges.length} défis actifs
              </p>
            </div>
          </div>
        </motion.div>

        {/* Active Challenges */}
        {activeChallenges.length > 0 && (
          <section className="mb-12" aria-labelledby="active-challenges">
            <h2 id="active-challenges" className="font-display text-xl font-bold mb-4 text-primary">
              🔥 Défis Actifs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ChallengeCard challenge={challenge} />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Completed Challenges */}
        {completedChallenges.length > 0 && (
          <section aria-labelledby="completed-challenges">
            <h2 id="completed-challenges" className="font-display text-xl font-bold mb-4 text-muted-foreground">
              ✅ Défis Terminés
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {completedChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ChallengeCard challenge={challenge} />
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </Layout>
    </>
  );
};

export default Challenges;
