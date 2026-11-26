import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";

export function StepTwo() {
    const navigate = useNavigate();
    
    return (
        <>
        <h1>Step Two</h1>
        <Button onClick={() => {navigate('/home')}}>
            Cancel
        </Button>
        <Button onClick={() => navigate('/step-three')}>
            Next
        </Button>
        </>
    )
}