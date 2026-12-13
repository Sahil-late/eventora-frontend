export const fetchData = async (endPoint:string, options = {}) => {
    const uri = 'http://localhost:3000'
    try {
        let res = await fetch(`${uri}/${endPoint}`, {
            ...options
        })
        if (res.status === 401) {
            res = await fetch(`${uri}/auth/refreshToken`, {
                credentials:"include",
                method:'get',
                headers:{
                    'content-type':'application/json'
                }
            })
            if (res.ok) {
               res = await fetch(`${uri}/${endPoint}`, {
                    ...options
                })
            }
        }
        return res
    } catch(error) {
        console.error(error)
    }
}