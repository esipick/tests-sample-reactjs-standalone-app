import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import { useMutation } from '@apollo/client';
// import Link from '@mui/material/Link';
import {  Link } from 'react-router-dom';
import FormHelperText from '@mui/material/FormHelperText';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { REGISTER_USER} from '../../apollo/requests'
import { useNavigate } from 'react-router-dom';

function Copyright(props) {
  return (
    <Typography variant="body2" color="text.secondary" align="center" {...props}>
      {'Copyright © '}
      {/* <Link color="inherit" href="https://mui.com/">
        Your Website
      </Link>{' '} */}
      {new Date().getFullYear()}
      {'.'}
    </Typography>
  );
}

const theme = createTheme();

export default function SignInSide() {

  const [signUpData, { loading, error, data }] = useMutation(REGISTER_USER);
  const [isValid, setIsValid] = React.useState(false)
  const [password, setPassword] = React.useState('')
  const navigate = useNavigate()
  if(data){
    navigate('/', {replace: true})
  }
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    signUpData({variables: {
      input: {
        email: data.get('email'),
        username: data.get('email'),
        firstName: data.get('fname'),
        lastName: data.get('lname'),
        password: data.get('password'),
        passwordConfirmation: data.get('confirm-password'),
        platform: "REACT"
      }
    }})
  };
  const checkPasswrod = (cp) => {
    if(password !== cp){
      setIsValid(true)
    } else if(password === cp){
      setIsValid(false)
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <Grid container component="main" sx={{ height: '100vh' }}>
        <CssBaseline />
        <Grid
          item
          xs={false}
          sm={4}
          md={7}
          sx={{
            backgroundImage: 'url(https://source.unsplash.com/random)',
            backgroundRepeat: 'no-repeat',
            backgroundColor: (t) =>
              t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
          <Box
            sx={{
              my: 8,
              mx: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
              {/* <LockOutlinedIcon /> */}
            </Avatar>
            <Typography component="h1" variant="h5">
              Sign up
            </Typography>
            <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                autoComplete="email"
                autoFocus
              />
              <TextField
                margin="normal"
                required
                fullWidth
                id="username"
                label="Username"
                name="username"
                autoFocus
              />
              <TextField
                margin="normal"
                required
                fullWidth
                id="fname"
                label="First Name"
                name="fname"
                autoFocus
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="lname"
                label="Last Name"
                id="lname"
                autoFocus
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                id="password"
                autoComplete="current-password"
                error={isValid}
                onChange={(e) => {setPassword(e.target.value)}}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="confirm-password"
                label="Confirm Password"
                type="password"
                id="confirm-password"
                autoComplete="current-password"
                onChange={(e) => checkPasswrod(e.target.value)}
                error={isValid}
              />
             { isValid ? (<FormHelperText style={{ color: 'red'}} variant="standard" id="component-error-text">Password Does Not Match</FormHelperText>) : ''}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
                disabled={isValid}
              >
                Sign Up
              </Button>
              <Grid container>
                <Grid item xs>
                  <Link to="/"> Forgot password?</Link><br/>
                </Grid>
                <Grid item>
                  
                  <Link to="/">Already  have an account? Sign In</Link><br/>
                </Grid>
              </Grid>
              <Copyright sx={{ mt: 5 }} />
            </Box>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
}