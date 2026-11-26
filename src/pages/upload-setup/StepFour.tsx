import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";

export function StepFour() {
    const navigate = useNavigate();
    
    return (
        <>
        <h1>Step Four</h1>
        <Button onClick={() => {navigate('/home')}}>
            Cancel
        </Button>
        <Button onClick={() => navigate('/home')}>
            Upload
        </Button>
        </>
    )
}