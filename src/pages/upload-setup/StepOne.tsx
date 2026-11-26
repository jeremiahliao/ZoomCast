import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";

export function StepOne() {
    const navigate = useNavigate();
    
    return (
        <>
        <h1>Step One</h1>
        <Button onClick={() => {navigate('/home')}}>
            Cancel
        </Button>
        <Button onClick={() => navigate('/step-two')}>
            Next
        </Button>
        </>
    )
}