import logo from '../../images/app-logo.png';

export default function ApplicationLogo(props) {
    return (
        <img 
            {...props} 
            src={logo} 
            alt="SMS Logo" 
        />
    );
}