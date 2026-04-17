const express= require('express')


let ans = 0
function CalculateSumOfNaturalNo(n) {

    for (let i=1 ; i<=n; i++){
        ans=ans+i
    }

    return ans


}

const app=express()

app.get('/' , function(req , res)
{
    const n = req.query.n
    const ans = CalculateSumOfNaturalNo(10)
    res.send(ans)
})

app.listen(3001)