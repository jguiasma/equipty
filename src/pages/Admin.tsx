import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Target, Trophy, History } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PointsManager } from '@/components/admin/PointsManager';
import { TeamManager } from '@/components/admin/TeamManager';
import { ChallengeManager } from '@/components/admin/ChallengeManager';
import { AdminHistory } from '@/components/admin/AdminHistory';
import { useApp } from '@/context/AppContext';
import { Helmet } from 'react-helmet-async';

const Admin = () => {
  const { currentUser, teams, challenges } = useApp();
  const [activeTab, setActiveTab] = useState('points');

  const totalPoints = teams.reduce((sum, team) => sum + team.points, 0);
  const totalMembers = teams.reduce((sum, team) => sum + team.members.length, 0);

  return (
    <>
      <Helmet>
        <title>Administration - Challenge Arena</title>
        <meta name="description" content="Dashboard administrateur pour gérer les équipes, les points et les challenges." />
      </Helmet>
      <Layout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center">
              <LayoutDashboard className="h-6 w-6 text-accent-foreground" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold gradient-text">
                Administration
              </h1>
              <p className="text-muted-foreground">
                Bienvenue, {currentUser.name}
              </p>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-card rounded-xl p-4">
              <Users className="h-5 w-5 text-primary mb-2" aria-hidden="true" />
              <p className="font-display text-2xl font-bold">{teams.length}</p>
              <p className="text-sm text-muted-foreground">Équipes</p>
            </div>
            <div className="glass-card rounded-xl p-4">
              <Trophy className="h-5 w-5 text-accent mb-2" aria-hidden="true" />
              <p className="font-display text-2xl font-bold">{totalPoints.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Points totaux</p>
            </div>
            <div className="glass-card rounded-xl p-4">
              <Target className="h-5 w-5 text-secondary mb-2" aria-hidden="true" />
              <p className="font-display text-2xl font-bold">{challenges.length}</p>
              <p className="text-sm text-muted-foreground">Challenges</p>
            </div>
            <div className="glass-card rounded-xl p-4">
              <Users className="h-5 w-5 text-success mb-2" aria-hidden="true" />
              <p className="font-display text-2xl font-bold">{totalMembers}</p>
              <p className="text-sm text-muted-foreground">Participants</p>
            </div>
          </div>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="glass-card p-1 h-auto flex-wrap">
            <TabsTrigger value="points" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Points</span>
            </TabsTrigger>
            <TabsTrigger value="teams" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Équipes</span>
            </TabsTrigger>
            <TabsTrigger value="challenges" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Target className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Challenges</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <History className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Historique</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="points">
            <PointsManager />
          </TabsContent>

          <TabsContent value="teams">
            <TeamManager />
          </TabsContent>

          <TabsContent value="challenges">
            <ChallengeManager />
          </TabsContent>

          <TabsContent value="history">
            <AdminHistory />
          </TabsContent>
        </Tabs>
      </Layout>
    </>
  );
};

export default Admin;
