import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";

export function StepThree() {
    const navigate = useNavigate();
    
    return (
        <>
        <h1>Step Three</h1>
        <Button onClick={() => {navigate('/home')}}>
            Cancel
        </Button>
        <Button onClick={() => navigate('/step-four')}>
            Next
        </Button>
        </>
    )
}