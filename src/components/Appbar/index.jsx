import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

import { useQuery } from '@apollo/client'
import { GET_USER_INFO } from '../../apollo/requests'

import { setLSItem } from '../../utils'




const theme = createTheme();

export default function Album() {
  const navigate = useNavigate()
 

  const handleLogout = () => {
    localStorage.clear();
    navigate('/', {replace: true})
  }
  const handleSettings = () => {
    navigate('/settings', {replace: true})
  }
  const  { loading, error, data } = useQuery(GET_USER_INFO);
  if(data){
    setLSItem("USER", data.getUser)
  }


  
  return (
    <ThemeProvider theme={theme}>
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
             Welcome {data ? data.getUser.firstName + ' ' + data.getUser.lastName : ''}
          </Typography>
          <Button onClick={handleLogout} color="inherit">Logout</Button>
          <Button onClick={handleSettings} color="inherit">settings</Button>
         
        </Toolbar>
      </AppBar>
    </Box>
    </ThemeProvider>
  );
}