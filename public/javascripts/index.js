window.addEventListener("click",(e)=>{
    if(e.target.dataset.action === "delete"){
        const postID = e.target.id
         console.log(postID)
        fetch(`http://localhost:5001/api/todos/${postID}`,{
            method:"DELETE"
        }).then(res=> {
            if(res.ok){
                window.location.reload()
            }
        }).catch(err=> console.log(err))
    }

    if(e.target.dataset.action ==="edit"){
        const postID = e.target.id 
        console.log(postID)

        const inp = document.getElementById(`editvalue-${postID}`)
        inp.classList.toggle("none")
       
    }
    if(e.target.dataset.action ==="send"){
        const id = e.target.id
        const value = document.getElementById(id).value
    
        fetch(`http://localhost:5001/api/todos/${id}`,{
            method:"PATCH",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({title:value})
        }).then(res=>{
            if(res.ok){
                window.location.reload()
            }
        }).catch(err=>console.log(err))
    }
    if(e.target.dataset.action === "logout"){
        e.preventDefault()
       const id = e.target.id
        console.log(id)
        fetch(`http://localhost:5001/auth/logout/${id}`,{
            method:"DELETE",
           
        }).then(res=>{
            if(res.ok){
                window.location.href="/"
            }
        }).catch(err=>console.log(err))

    }
})