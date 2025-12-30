function ConditionallyRenderedComponent({isLoggedIn, flag}){
    if(isLoggedIn) return <h1>Welcome Back!</h1>
    else{
        return flag ? <h1>Please sign up</h1> : <h1>Please Sign in</h1>
    }
}

export default ConditionallyRenderedComponent;