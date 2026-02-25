const cl = console.log;

const BlogForm = document.getElementById('BlogForm')
const titlecontrol = document.getElementById('title')
const contentcontrol = document.getElementById('content')
const blogcontainer = document.getElementById('blogcontainer')

let blogsArr =[
    {
        title : "Async Js Using Promise",
        content : "JavaScript Promises are a core part of modern asynchronous programming, offering a cleaner and more structured way to handle operations like API calls or file loading that don't complete immediately. "
    },

    {
        title:"Async Js Using async await",
        content :"JavaScript's async and await keywords provide a modern, cleaner syntax for handling asynchronous operations, making them look and behave like synchronous code while being built on top of Promises. "
    }
]

function createcard(arr){
    result = '';
    arr.forEach((ele)=>{
         result += `<div class="card mb-4">
                    <div class="card-header">
                        <h3 class="m-3">${ele.title}</h3>
                        
                    </div>
                    <div class="card-body">
                        <p class="m-0">${ele.content}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-outline-primary btn-sm">Edit</button>
                        <button class="btn btn-outline-primary btn-sm">Remove</button>
                    </div>


                </div>`

    })
    let blogcontainer = document.getElementById('blogcontainer')
                blogcontainer.innerHTML = result;
}



function onblogsubmit(eve){
    eve.preventDefault()
    let blog = {
        title : titlecontrol.value ,
        content : contentcontrol.value
    }
    cl(blog)
    BlogForm.reset();
    createblog(blog)
    .then(res =>{
        cl(res)
         return fetchblog()
    })
    .then(data =>{
        return createcard(data)
         Swal.fire({
            title : res,
            icon : 'success',
            timer : 3000
        })
       
    })
        

    .catch(err =>{
        Swal.fire({
            title : err,
            icon :'error',
            timer : 3000
        })
    })
}




function createblog(blog){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let errror = Math.random() >= .2 ? false : true
            if(!errror){
                blogsArr.unshift(blog)
                resolve(`The New Blog is Created Successfully!!1`)
            }else{
                reject(`Something Went Wrong ,while Creating New Blog!!!`)
            }
        },1000)
    })
}


function  fetchblog(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let error = Math.random() >= .2 ? false : true;
            if(!error){
                let data = blogsArr
                resolve(data)
            }else{
                reject(`Something went Wrong while fetching blog!!!`)
            }
        },600)
    })
}
BlogForm.addEventListener('submit',onblogsubmit)
