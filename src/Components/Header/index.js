import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import logo from '../../Images/logo.png';
import CountruyDropdown from '../Contry-Dropdown';

const Header = () => {
    return (
        <div>
            <Box>
                <AppBar position="static">
                    <Toolbar variant="dense" sx={{ justifyContent: 'center' }}>
                        <Typography
                            variant="body1"
                            sx={{ width: '100%', textAlign: 'center' }}
                        >
                            Due to heavy rain your orders may delay
                        </Typography>
                    </Toolbar>
                </AppBar>

            </Box>
            <div className='header'>
                <div className='container'>
                    <div className='row align-items-center'>
                        <div className='col-sm-2 p-2'>
                            <img className='logo img-fluid' src={logo} alt="logo"/>
                        </div>
                         <div className='col-sm-4'>
                            <CountruyDropdown/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;