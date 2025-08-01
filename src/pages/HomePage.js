import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  Avatar,
  CircularProgress,
  Alert
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  People as UsersIcon,
  Business as BuildingIcon,
  CreditCard as CreditCardIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ClockIcon,
  Warning as AlertTriangleIcon,
  Dashboard as ActivityIcon
} from '@mui/icons-material';

// Styled components
const GradientCard = styled(Card)(({ bgcolor }) => ({
  background: bgcolor,
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
  },
  borderRadius: '12px',
}));

const StatusProgress = styled(LinearProgress)(({ progresscolor }) => ({
  height: 12,
  borderRadius: 6,
  backgroundColor: '#e0e0e0',
  '& .MuiLinearProgress-bar': {
    backgroundColor: progresscolor,
    borderRadius: 6,
  },
}));

const StatCard = ({ title, value, icon: Icon, color, subtitle, bgGradient }) => (
  <GradientCard bgcolor={bgGradient}>
    <CardContent sx={{ p: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
        <Avatar sx={{ bgcolor: color.iconBg, width: 64, height: 64, mb: 2 }}>
          <Icon sx={{ fontSize: 32, color: color.icon }} />
        </Avatar>
        <Box textAlign="right">
          <Typography variant="h3" sx={{ fontWeight: 'bold', color: color.text }}>
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
        {title}
      </Typography>
    </CardContent>
  </GradientCard>
);

const CreditStatusCard = ({ stats }) => {
  const total = stats.creditsEnCours + stats.creditsTermines + stats.creditsEnRetard;
  
  const StatusItem = ({ icon: Icon, label, value, percent, color }) => (
    <Box mb={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <Box display="flex" alignItems="center" gap={1}>
          <Icon sx={{ fontSize: 20, color: color.icon }} />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {label}
          </Typography>
        </Box>
        <Chip
          label={value}
          size="small"
          sx={{
            backgroundColor: color.chipBg,
            color: color.chipText,
            fontWeight: 'bold',
          }}
        />
      </Box>
      <StatusProgress variant="determinate" value={percent} progresscolor={color.progress} />
    </Box>
  );

  const statusItems = [
    {
      icon: ClockIcon,
      label: "En Cours",
      value: stats.creditsEnCours,
      percent: total > 0 ? (stats.creditsEnCours / total) * 100 : 0,
      color: {
        icon: '#ed6c02',
        chipBg: '#fff3e0',
        chipText: '#e65100',
        progress: '#ff9800'
      }
    },
    {
      icon: CheckCircleIcon,
      label: "Terminés",
      value: stats.creditsTermines,
      percent: total > 0 ? (stats.creditsTermines / total) * 100 : 0,
      color: {
        icon: '#2e7d32',
        chipBg: '#e8f5e8',
        chipText: '#1b5e20',
        progress: '#4caf50'
      }
    },
    {
      icon: AlertTriangleIcon,
      label: "En Retard",
      value: stats.creditsEnRetard,
      percent: total > 0 ? (stats.creditsEnRetard / total) * 100 : 0,
      color: {
        icon: '#d32f2f',
        chipBg: '#ffebee',
        chipText: '#c62828',
        progress: '#f44336'
      }
    }
  ];

  return (
    <Card sx={{ p: 3, borderRadius: '12px' }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        État des Crédits
      </Typography>
      {statusItems.map((item, index) => (
        <StatusItem key={index} {...item} />
      ))}
    </Card>
  );
};

function HomePage() {
  const [stats, setStats] = useState({
    totalClients: 0,
    totalAgents: 0,
    totalCredits: 0,
    creditsEnCours: 0,
    creditsTermines: 0,
    creditsEnRetard: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:8080/dashboard/stats');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setStats(data);
        setError(null);
      } catch (error) {
        console.error('Error fetching stats:', error);
        setError('Erreur lors du chargement des données');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Clients",
      value: stats.totalClients,
      icon: UsersIcon,
      subtitle: "Clients actifs",
      bgGradient: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
      color: { text: '#1976d2', icon: '#1976d2', iconBg: '#e3f2fd' }
    },
    {
      title: "Total Agents",
      value: stats.totalAgents,
      icon: BuildingIcon,
      subtitle: "Agents disponibles",
      bgGradient: "linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)",
      color: { text: '#7b1fa2', icon: '#7b1fa2', iconBg: '#f3e5f5' }
    },
    {
      title: "Total Crédits",
      value: stats.totalCredits,
      icon: CreditCardIcon,
      subtitle: "Dossiers traités",
      bgGradient: "linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)",
      color: { text: '#00695c', icon: '#00695c', iconBg: '#e0f2f1' }
    }
  ];

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Box textAlign="center">
          <CircularProgress size={48} sx={{ color: '#1976d2', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            Chargement du tableau de bord...
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        py: 4
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Box
          sx={{
            background: '#FFAD00',
            borderRadius: '16px',
            p: 4,
            mb: 4,
            color: 'white',
            boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)',
          }}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 64, height: 64 }}>
              <ActivityIcon sx={{ fontSize: 32, color: 'white' }} />
            </Avatar>
            <Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                Tableau de Bord
              </Typography>
            </Box>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {statCards.map((card, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <StatCard {...card} />
            </Grid>
          ))}
        </Grid>

        {/* Credit Status Section */}
        <Box sx={{ maxWidth: '800px', margin: '0 auto' }}>
          <CreditStatusCard stats={stats} />
        </Box>
      </Container>
    </Box>
  );
}

export default HomePage;