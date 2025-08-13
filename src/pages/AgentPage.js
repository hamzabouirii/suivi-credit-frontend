import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  CircularProgress,
  Box,
  Chip,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Snackbar,
  Alert,
  IconButton,
  InputAdornment,
  Avatar,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import BusinessIcon from '@mui/icons-material/Business';
import BadgeIcon from '@mui/icons-material/Badge';
import axiosInstance from '../api/axiosInstance';

const AgentPage = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [newAgent, setNewAgent] = useState({
    nom: '',
    prenom: '',
    email: '',
    matricule: '',
    agence: '',
    actif: true
  });
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [agentToDelete, setAgentToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get('/agent');
      setAgents(response.data);
    } catch (err) {
      console.error('Erreur lors du chargement des agents :', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewAgent({ ...newAgent, [name]: type === 'checkbox' ? checked : value });
  };

  const handleCreateAgent = async () => {
    try {
      await axiosInstance.post('/agent', newAgent);
      fetchAgents();
      setSnackbarOpen(true);
      setOpenDialog(false);
      setNewAgent({
        nom: '',
        prenom: '',
        email: '',
        matricule: '',
        agence: '',
        actif: true,
        motDePasse: '',
        username: ''
      });
    } catch (err) {
      console.error('Erreur lors de la création de l\'agent :', err);
    }
  };

  const openDeleteConfirmation = (agent) => {
    setAgentToDelete(agent);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteAgent = async () => {
    try {
      await axiosInstance.delete(`/agent/${agentToDelete.id}`);
      fetchAgents();
      setDeleteDialogOpen(false);
      setSnackbarOpen(true);
    } catch (err) {
      console.error('Erreur lors de la suppression de l\'agent :', err);
    }
  };

  const filteredAgents = agents.filter((agent) =>
    agent.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.matricule.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getInitials = (nom, prenom) => {
    return `${nom.charAt(0)}${prenom.charAt(0)}`.toUpperCase();
  };

  const getRandomColor = (index) => {
    const colors = ['#ff6b35', '#f7931e', '#ffd23f', '#06d6a0', '#118ab2', '#073b4c'];
    return colors[index % colors.length];
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'white', py: 4 }}>
      <Container maxWidth="xl" sx={{ pt: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Button
            variant="contained"
            startIcon={<PersonAddIcon />}
            onClick={() => setOpenDialog(true)}
            sx={{
              backgroundColor: '#ff8000ff',
              color: 'white',
              borderRadius: 2,
              px: 3,
              py: 1.2,
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: '#bb7413',
              },
            }}
          >
            Ajouter Agent
          </Button>
          
          <TextField
            placeholder="Rechercher par nom ou matricule..."
            variant="outlined"
            size="medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              minWidth: 280,
              '& .MuiOutlinedInput-root': {
                borderRadius: 8,
                backgroundColor: 'white',
                border: '1px solid #e0e0e0',
                '&:hover': {
                  borderColor: '#34495e',
                },
                '&.Mui-focused': {
                  borderColor: '#34495e',
                },
                '& fieldset': {
                  border: 'none',
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#7f8c8d' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
            <CircularProgress size={50} sx={{ color: '#34495e' }} />
          </Box>
        ) : (
          <Paper elevation={3} sx={{ borderRadius: 4, overflow: 'hidden', background: 'white' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#ff8000ff' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem', py: 2 }}>
                    Agent
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Contact
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Agence
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Matricule
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Statut
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAgents.map((agent, index) => (
                  <TableRow
                    key={agent.id}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'rgba(52,73,94,0.04)',
                      },
                      borderBottom: '1px solid #f5f5f5',
                    }}
                  >
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{
                            backgroundColor: getRandomColor(index),
                            width: 50,
                            height: 50,
                            fontSize: '1.2rem',
                            fontWeight: 'bold',
                          }}
                        >
                          {getInitials(agent.nom, agent.prenom)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="600" color="#2c3e50">
                            {agent.nom} {agent.prenom}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box>
                        <Box display="flex" alignItems="center" gap={1}>
                          <EmailIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                          <Typography variant="body2" color="#2c3e50">{agent.email}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <BusinessIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                        <Typography variant="body2" color="#2c3e50">{agent.agence}</Typography>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <BadgeIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                        <Typography variant="body2" fontWeight="600" color="#2c3e50">
                          {agent.matricule}
                        </Typography>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Chip
                        label={agent.actif ? "Actif" : "Inactif"}
                        color={agent.actif ? "success" : "error"}
                        variant="filled"
                        sx={{
                          fontWeight: 'bold',
                          borderRadius: 2,
                          px: 2,
                        }}
                      />
                    </TableCell>
                    
                    <TableCell>
                      <Box display="flex" gap={1}>
                        <IconButton
                          sx={{
                            color: '#7f8c8d',
                            '&:hover': {
                              backgroundColor: 'rgba(127,140,141,0.1)',
                              color: '#34495e',
                            },
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => openDeleteConfirmation(agent)}
                          sx={{
                            '&:hover': {
                              backgroundColor: 'rgba(244,67,54,0.1)',
                            },
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        )}

        {/* Dialog - Ajouter agent */}
        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
            },
          }}
        >
          <DialogTitle
            sx={{
              backgroundColor: '#d28b19ff',
              color: 'white',
              textAlign: 'center',
              py: 3,
            }}
          >
            <PersonAddIcon sx={{ mr: 2, fontSize: '2rem' }} />
            <Typography variant="h5" component="span" fontWeight="bold">
              Ajouter un nouvel agent
            </Typography>
          </DialogTitle>
          
          <DialogContent sx={{ py: 4 }}>
            <Box display="grid" gridTemplateColumns="1fr 1fr" gap={3} mt={2}>
              {[
                { field: 'nom', label: 'Nom', icon: <PersonIcon /> },
                { field: 'prenom', label: 'Prénom', icon: <PersonIcon /> },
                { field: 'email', label: 'Email', icon: <EmailIcon /> },
                { field: 'matricule', label: 'Matricule', icon: <BadgeIcon /> },
                { field: 'agence', label: 'Agence', icon: <BusinessIcon /> },
                { field: 'username', label: 'Username', icon: <PersonIcon /> },
                { field: 'motDePasse', label: 'Mot de pass', icon: <PersonIcon /> },
              ].map(({ field, label, icon }) => (
                <TextField
                  key={field}
                  name={field}
                  label={label}
                  fullWidth
                  variant="outlined"
                  value={newAgent[field]}
                  onChange={handleInputChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: '#d28b19ff',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#d28b19ff',
                      },
                    },
                    '& .MuiInputLabel-focused': {
                      color: '#d28b19ff',
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {React.cloneElement(icon, { sx: { color: '#d28b19ff' } })}
                      </InputAdornment>
                    ),
                  }}
                />
              ))}
            </Box>
            <Box mt={3}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newAgent.actif}
                    onChange={handleInputChange}
                    name="actif"
                    sx={{
                      color: '#d28b19ff',
                      '&.Mui-checked': {
                        color: '#d28b19ff',
                      },
                    }}
                  />
                }
                label="Agent actif"
              />
            </Box>
          </DialogContent>
          
          <DialogActions sx={{ px: 4, pb: 4 }}>
            <Button
              onClick={() => setOpenDialog(false)}
              variant="outlined"
              sx={{
                borderRadius: 25,
                px: 4,
                py: 1,
                borderColor: '#d28b19ff',
                color: '#d28b19ff',
                '&:hover': {
                  borderColor: '#bb7413',
                  backgroundColor: 'rgba(210,139,25,0.1)',
                },
              }}
            >
              Annuler
            </Button>
            <Button
              onClick={handleCreateAgent}
              variant="contained"
              sx={{
                backgroundColor: '#d28b19ff',
                borderRadius: 25,
                px: 4,
                py: 1,
                '&:hover': {
                  backgroundColor: '#bb7413',
                },
              }}
            >
              Ajouter
            </Button>
          </DialogActions>
        </Dialog>

        {/* Dialog - Confirmation suppression */}
        <Dialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          PaperProps={{
            sx: {
              borderRadius: 4,
            },
          }}
        >
          <DialogTitle sx={{ textAlign: 'center', py: 3, color: '#d32f2f' }}>
            <DeleteIcon sx={{ fontSize: '3rem', mb: 2 }} />
            <Typography variant="h5" fontWeight="bold">
              Confirmer la suppression
            </Typography>
          </DialogTitle>
          
          <DialogContent sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="body1" color="text.secondary">
              Êtes-vous sûr de vouloir supprimer cet agent ?
              <br />
              Cette action ne peut pas être annulée.
            </Typography>
          </DialogContent>
          
          <DialogActions sx={{ px: 4, pb: 4, justifyContent: 'center', gap: 2 }}>
            <Button
              onClick={() => setDeleteDialogOpen(false)}
              variant="outlined"
              sx={{ borderRadius: 25, px: 4 }}
            >
              Annuler
            </Button>
            <Button
              onClick={confirmDeleteAgent}
              variant="contained"
              color="error"
              sx={{
                borderRadius: 25,
                px: 4,
              }}
            >
              Supprimer
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={4000}
          onClose={() => setSnackbarOpen(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity="success"
            variant="filled"
            onClose={() => setSnackbarOpen(false)}
            sx={{
              borderRadius: 3,
            }}
          >
            Opération effectuée avec succès !
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default AgentPage;