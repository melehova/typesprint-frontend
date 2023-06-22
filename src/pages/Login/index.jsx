import { useEffect } from "react"

const Login = () => {
    useEffect(() => {
        window.location.href = 'http://localhost:8080/api/login';
    })

    return (<></>)
}

export default Login