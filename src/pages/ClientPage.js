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
  Avatar
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BadgeIcon from '@mui/icons-material/Badge';

const ClientPage = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [newClient, setNewClient] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    actif: true,
    cin: ''
  });
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = () => {
    setLoading(true);
    fetch('http://localhost:8080/clients')
      .then((res) => res.json())
      .then((data) => {
        setClients(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Erreur lors du chargement des clients :', err);
        setLoading(false);
      });
  };

  const handleInputChange = (e) => {
    setNewClient({ ...newClient, [e.target.name]: e.target.value });
  };

  const handleCreateClient = () => {
    fetch('http://localhost:8080/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newClient)
    })
      .then((res) => res.json())
      .then(() => {
        fetchClients();
        setSnackbarOpen(true);
        setOpenDialog(false);
        setNewClient({
          nom: '',
          prenom: '',
          email: '',
          telephone: '',
          adresse: '',
          actif: true,
          cin: ''
        });
      })
      .catch((err) => console.error('Erreur lors de la création du client :', err));
  };

  const openDeleteConfirmation = (client) => {
    setClientToDelete(client);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteClient = () => {
    fetch(`http://localhost:8080/clients/${clientToDelete.id}`, {
      method: 'DELETE'
    })
      .then(() => {
        fetchClients();
        setDeleteDialogOpen(false);
        setSnackbarOpen(true);
      })
      .catch((err) => console.error('Erreur lors de la suppression du client :', err));
  };

  const filteredClients = clients.filter((client) =>
    client.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.cin.toLowerCase().includes(searchTerm.toLowerCase())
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
                backgroundColor: '#2c3e50',
              },
            }}
          >
            Ajouter Client
          </Button>
          
          <TextField
            placeholder="Rechercher par nom ou CIN..."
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
                <TableRow sx={{ backgroundColor: '#ff7b00ff' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem', py: 2 }}>
                    Client
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Contact
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Adresse
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    CIN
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
                {filteredClients.map((client, index) => (
                  <TableRow
                    key={client.id}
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
                          {getInitials(client.nom, client.prenom)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="600" color="#2c3e50">
                            {client.nom} {client.prenom}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box>
                        <Box display="flex" alignItems="center" gap={1} mb={1}>
                          <EmailIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                          <Typography variant="body2" color="#2c3e50">{client.email}</Typography>
                        </Box>
                        <Box display="flex" alignItems="center" gap={1}>
                          <PhoneIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                          <Typography variant="body2" color="#2c3e50">{client.telephone}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <LocationOnIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                        <Typography variant="body2" color="#2c3e50">{client.adresse}</Typography>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <BadgeIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                        <Typography variant="body2" fontWeight="600" color="#2c3e50">
                          {client.cin}
                        </Typography>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Chip
                        label={client.actif ? "Actif" : "Inactif"}
                        color={client.actif ? "success" : "error"}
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
                          onClick={() => openDeleteConfirmation(client)}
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

        {/* Dialog - Ajouter client */}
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
              backgroundColor: '#ff6b35',
              color: 'white',
              textAlign: 'center',
              py: 3,
            }}
          >
            <PersonAddIcon sx={{ mr: 2, fontSize: '2rem' }} />
            <Typography variant="h5" component="span" fontWeight="bold">
              Ajouter un nouveau client
            </Typography>
          </DialogTitle>
          
          <DialogContent sx={{ py: 4 }}>
            <Box display="grid" gridTemplateColumns="1fr 1fr" gap={3} mt={2}>
              {[
                { field: 'nom', label: 'Nom', icon: <PersonIcon /> },
                { field: 'prenom', label: 'Prénom', icon: <PersonIcon /> },
                { field: 'email', label: 'Email', icon: <EmailIcon /> },
                { field: 'telephone', label: 'Téléphone', icon: <PhoneIcon /> },
                { field: 'adresse', label: 'Adresse', icon: <LocationOnIcon /> },
                { field: 'cin', label: 'CIN', icon: <BadgeIcon /> },
              ].map(({ field, label, icon }) => (
                <TextField
                  key={field}
                  name={field}
                  label={label}
                  fullWidth
                  variant="outlined"
                  value={newClient[field]}
                  onChange={handleInputChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: '#ff6b35',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#ff6b35',
                      },
                    },
                    '& .MuiInputLabel-focused': {
                      color: '#ff6b35',
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {React.cloneElement(icon, { sx: { color: '#ff6b35' } })}
                      </InputAdornment>
                    ),
                  }}
                />
              ))}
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
                borderColor: '#ff6b35',
                color: '#ff6b35',
                '&:hover': {
                  borderColor: '#f7931e',
                  backgroundColor: 'rgba(255,107,53,0.1)',
                },
              }}
            >
              Annuler
            </Button>
            <Button
              onClick={handleCreateClient}
              variant="contained"
              sx={{
                backgroundColor: '#ff6b35',
                borderRadius: 25,
                px: 4,
                py: 1,
                '&:hover': {
                  backgroundColor: '#f7931e',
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
              Êtes-vous sûr de vouloir supprimer ce client ?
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
              onClick={confirmDeleteClient}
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

export default ClientPage;