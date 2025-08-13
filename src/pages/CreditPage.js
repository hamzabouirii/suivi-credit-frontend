import React, { useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import {
  Container, Typography, Table, TableHead, TableRow, TableCell, TableBody, Paper,
  CircularProgress, Box, Chip, Button, Dialog, DialogActions, DialogContent,
  DialogTitle, TextField, Snackbar, Alert, InputAdornment, MenuItem, Select,
  FormControl, InputLabel
} from '@mui/material';
import {
  Add as AddIcon, Search as SearchIcon, Visibility as VisibilityIcon,
  AccountBalance as AccountBalanceIcon, Person as PersonIcon, Badge as BadgeIcon,
  Percent as PercentIcon, CalendarToday as CalendarTodayIcon, Payment as PaymentIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

const CreditPage = () => {
  const [clientCin, setClientCin] = useState('');
  const [credits, setCredits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEcheancesDialog, setOpenEcheancesDialog] = useState(false);
  const [echeances, setEcheances] = useState([]);
  const [selectedCreditInfo, setSelectedCreditInfo] = useState(null);
  const [loadingEcheances, setLoadingEcheances] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [newCredit, setNewCredit] = useState({
    montant: '', dureeMois: '', tauxInteret: '', type: '', statut: 'EN_COURS',
    clientCin: '', agentMatricule: ''
  });

  const creditTypes = ['AUTO', 'IMMOBILIER', 'PERSONNEL', 'CONSOMMATION'];

  const showSnackbar = (message, severity = 'success') => 
    setSnackbar({ open: true, message, severity });

  const formatMontant = (montant) => 
    new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(montant);

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('fr-FR') : 'Invalid';

  const getStatutColor = (statut) => ({
    'EN_COURS': 'primary', 'TERMINE': 'success', 'SUSPENDU': 'error'
  }[statut] || 'default');

  const getTypeColor = (type) => ({
    'AUTO': '#ff6b35', 'IMMOBILIER': '#06d6a0', 'PERSONNEL': '#118ab2', 
    'CONSOMMATION': '#f7931e'
  }[type] || '#073b4c');

  const handleSearchCredits = async () => {
  if (!clientCin.trim()) return showSnackbar('Veuillez entrer un CIN client', 'error');
  
  setLoading(true);
  setSearchPerformed(true);
  
  try {
    const response = await axiosInstance.get(`/api/credits/client/${clientCin}`);
    setCredits(response.data);
    if (!response.data.length) showSnackbar('Aucun crédit trouvé pour ce client', 'info');
  } catch (err) {
    setCredits([]);
    const message = err.response?.status === 404 ? 'Client non trouvé' : 'Erreur serveur';
    showSnackbar(message, 'error');
  } finally {
    setLoading(false);
  }
};

  const handleCreateCredit = async () => {
  const { montant, dureeMois, tauxInteret, type, clientCin: cin, agentMatricule } = newCredit;
  if (!montant || !dureeMois || !tauxInteret || !type || !cin || !agentMatricule) {
    return showSnackbar('Veuillez remplir tous les champs', 'error');
  }

  const creditData = {
    montant: parseFloat(montant), dureeMois: parseInt(dureeMois),
    tauxInteret: parseFloat(tauxInteret), type, statut: newCredit.statut,
    clientCin: cin, agentMatricule
  };

  try {
    await axiosInstance.post('/api/credits', creditData);
    setOpenCreateDialog(false);
    showSnackbar('Crédit créé avec succès');
    setNewCredit({ montant: '', dureeMois: '', tauxInteret: '', type: '', 
                  statut: 'EN_COURS', clientCin: '', agentMatricule: '' });
    if (clientCin && searchPerformed) handleSearchCredits();
  } catch (err) {
    showSnackbar(err.response?.data || 'Erreur lors de la création', 'error');
  }
};

  const handlePayerEcheance = async (echeanceId) => {
  try {
    await axiosInstance.put(`/api/credits/echeances/${echeanceId}/payer`);
    showSnackbar('Échéance payée avec succès');
    handleViewEcheances(selectedCreditInfo);
  } catch (err) {
    showSnackbar(err.response?.data || 'Erreur lors du paiement', 'error');
  }
};

  // Replace the handleViewEcheances function:
const handleViewEcheances = async (credit) => {
  setSelectedCreditInfo(credit);
  setLoadingEcheances(true);
  setOpenEcheancesDialog(true);
  setEcheances([]);

  try {
    const response = await axiosInstance.get(`/api/credits/credit/${credit.id}`);
    setEcheances(response.data);
  } catch (err) {
    setEcheances([]);
    showSnackbar('Erreur lors du chargement des échéances', 'error');
  } finally {
    setLoadingEcheances(false);
  }
};

  const tableHeaderStyle = { color: 'white', fontWeight: 'bold', fontSize: '1.1rem' };
  const iconStyle = { color: '#7f8c8d', fontSize: '1rem' };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'white', py: 4 }}>
      <Container maxWidth="xl" sx={{ pt: 3 }}>
        <Typography variant="h4" fontWeight="bold" mb={4} color="#2c3e50">
          Gestion des Crédits
        </Typography>

        <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: 4 }}>
          <Box display="flex" gap={2} alignItems="center">
            <TextField
              placeholder="Entrez le CIN du client..."
              variant="outlined"
              value={clientCin}
              onChange={(e) => setClientCin(e.target.value)}
              sx={{ flex: 1, '& .MuiOutlinedInput-root': { borderRadius: 8 } }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><PersonIcon sx={iconStyle} /></InputAdornment>
              }}
            />
            <Button variant="contained" onClick={handleSearchCredits} disabled={loading}
              sx={{ backgroundColor: '#3498db', borderRadius: 2, px: 3, py: 1.5, '&:hover': { backgroundColor: '#2980b9' } }}
              startIcon={<SearchIcon />}>
              Rechercher
            </Button>
            <Button variant="contained" onClick={() => setOpenCreateDialog(true)}
              sx={{ backgroundColor: '#27ae60', borderRadius: 2, px: 3, py: 1.5, '&:hover': { backgroundColor: '#229954' } }}
              startIcon={<AddIcon />}>
              Nouveau Crédit
            </Button>
          </Box>
        </Paper>

        {searchPerformed && (
          <>
            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress size={50} sx={{ color: '#34495e' }} />
              </Box>
            ) : credits.length > 0 ? (
              <Paper elevation={3} sx={{ borderRadius: 4, overflow: 'hidden' }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#ff7b00ff' }}>
                      {['Montant', 'Durée', 'Taux', 'Type', 'Statut', 'CIN Client', 'Matricule Agent', 'Actions']
                        .map(header => <TableCell key={header} sx={tableHeaderStyle}>{header}</TableCell>)}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {credits.map((credit) => (
                      <TableRow key={credit.id} sx={{ '&:hover': { backgroundColor: 'rgba(52,73,94,0.04)' } }}>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <AccountBalanceIcon sx={iconStyle} />
                            <Typography variant="body2" fontWeight="600" color="#2c3e50">
                              {formatMontant(credit.montant)}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <CalendarTodayIcon sx={iconStyle} />
                            <Typography variant="body2" color="#2c3e50">{credit.dureeMois} mois</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <PercentIcon sx={iconStyle} />
                            <Typography variant="body2" color="#2c3e50">
                              {(credit.tauxInteret * 100).toFixed(1)}%
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip label={credit.type} sx={{ backgroundColor: getTypeColor(credit.type), 
                            color: 'white', fontWeight: 'bold', borderRadius: 2 }} />
                        </TableCell>
                        <TableCell>
                          <Chip label={credit.statut} color={getStatutColor(credit.statut)} 
                            variant="filled" sx={{ fontWeight: 'bold', borderRadius: 2 }} />
                        </TableCell>
                        <TableCell><Typography variant="body2" color="#2c3e50">{credit.clientCin}</Typography></TableCell>
                        <TableCell><Typography variant="body2" color="#2c3e50">{credit.agentMatricule}</Typography></TableCell>
                        <TableCell>
                          <Button variant="outlined" size="small" onClick={() => handleViewEcheances(credit)}
                            startIcon={<VisibilityIcon />} sx={{ borderColor: '#3498db', color: '#3498db',
                            '&:hover': { borderColor: '#2980b9', backgroundColor: 'rgba(52,152,219,0.1)' } }}>
                            Voir échéances
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Paper>
            ) : (
              <Paper elevation={3} sx={{ p: 4, textAlign: 'center', borderRadius: 4 }}>
                <Typography variant="h6" color="text.secondary">
                  Aucun crédit trouvé pour le CIN: {clientCin}
                </Typography>
              </Paper>
            )}
          </>
        )}

        {/* Dialog Créer crédit */}
        <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} 
          maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 4 } }}>
          <DialogTitle sx={{ backgroundColor: '#27ae60', color: 'white', textAlign: 'center', py: 3 }}>
            <AddIcon sx={{ mr: 2, fontSize: '2rem' }} />
            <Typography variant="h5" component="span" fontWeight="bold">
              Créer un nouveau crédit
            </Typography>
          </DialogTitle>
          <DialogContent sx={{ py: 4 }}>
            <Box display="grid" gridTemplateColumns="1fr 1fr" gap={3} mt={2}>
              {[
                { name: 'montant', label: 'Montant', type: 'number', icon: AccountBalanceIcon },
                { name: 'dureeMois', label: 'Durée (mois)', type: 'number', icon: CalendarTodayIcon },
                { name: 'tauxInteret', label: 'Taux d\'intérêt (décimal)', type: 'number', step: '0.01', icon: PercentIcon },
                { name: 'clientCin', label: 'CIN du client', type: 'text', icon: PersonIcon },
                { name: 'agentMatricule', label: 'Matricule de l\'agent', type: 'text', icon: BadgeIcon }
              ].map(field => {
                const Icon = field.icon;
                return (
                  <TextField key={field.name} name={field.name} label={field.label} 
                    type={field.type} step={field.step} fullWidth
                    value={newCredit[field.name]} 
                    onChange={(e) => setNewCredit({ ...newCredit, [e.target.name]: e.target.value })}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><Icon sx={{ color: '#27ae60' }} /></InputAdornment>
                    }} />
                );
              })}
              <FormControl fullWidth>
                <InputLabel>Type de crédit</InputLabel>
                <Select name="type" value={newCredit.type} label="Type de crédit"
                  onChange={(e) => setNewCredit({ ...newCredit, type: e.target.value })}>
                  {creditTypes.map(type => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 4, pb: 4 }}>
            <Button onClick={() => setOpenCreateDialog(false)} variant="outlined"
              sx={{ borderRadius: 25, px: 4, borderColor: '#27ae60', color: '#27ae60' }}>
              Annuler
            </Button>
            <Button onClick={handleCreateCredit} variant="contained"
              sx={{ backgroundColor: '#27ae60', borderRadius: 25, px: 4, '&:hover': { backgroundColor: '#229954' } }}>
              Créer
            </Button>
          </DialogActions>
        </Dialog>

        {/* Dialog Échéances */}
        <Dialog open={openEcheancesDialog} onClose={() => setOpenEcheancesDialog(false)} 
          maxWidth="lg" fullWidth PaperProps={{ sx: { borderRadius: 4 } }}>
          <DialogTitle sx={{ backgroundColor: '#3498db', color: 'white', textAlign: 'center', py: 3 }}>
            <PaymentIcon sx={{ mr: 2, fontSize: '2rem' }} />
            <Typography variant="h5" component="span" fontWeight="bold">Échéances du crédit</Typography>
            {selectedCreditInfo && (
              <Typography variant="subtitle1" sx={{ mt: 1, opacity: 0.9 }}>
                Crédit de {formatMontant(selectedCreditInfo.montant)} - {selectedCreditInfo.dureeMois} mois
              </Typography>
            )}
          </DialogTitle>
          <DialogContent sx={{ py: 4 }}>
            {loadingEcheances ? (
              <Box display="flex" justifyContent="center" py={4}><CircularProgress /></Box>
            ) : echeances.length > 0 ? (
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#ecf0f1' }}>
                    {['Date de paiement', 'Montant', 'Payé', 'En retard', 'Actions']
                      .map(header => <TableCell key={header} sx={{ fontWeight: 'bold' }}>{header}</TableCell>)}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {echeances.map((echeance, index) => (
                    <TableRow key={index}>
                      <TableCell>{formatDate(echeance.datePaiement)}</TableCell>
                      <TableCell>{formatMontant(echeance.montant)}</TableCell>
                      <TableCell>
                        <Chip label={echeance.paye ? "Oui" : "Non"} 
                          color={echeance.paye ? "success" : "error"} size="small" />
                      </TableCell>
                      <TableCell>
                        <Chip label={echeance.en_retard ? "Oui" : "Non"} 
                          color={echeance.en_retard ? "error" : "success"} size="small" />
                      </TableCell>
                      <TableCell>
                        {!echeance.paye && (
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => handlePayerEcheance(echeance.id)}
                            startIcon={<CheckCircleIcon />}
                            sx={{
                              backgroundColor: '#27ae60',
                              '&:hover': { backgroundColor: '#229954' },
                              borderRadius: 2
                            }}
                          >
                            Payer
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <Box textAlign="center" py={4}>
                <Typography variant="body1" color="text.secondary">
                  Aucune échéance trouvée pour ce crédit
                </Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 4, pb: 4 }}>
            <Button onClick={() => setOpenEcheancesDialog(false)} variant="contained"
              sx={{ backgroundColor: '#3498db', borderRadius: 25, px: 4 }}>
              Fermer
            </Button>
          </DialogActions>
        </Dialog>

        <Snackbar open={snackbar.open} autoHideDuration={4000}
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
          <Alert severity={snackbar.severity} variant="filled"
            onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
            sx={{ borderRadius: 3 }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default CreditPage;