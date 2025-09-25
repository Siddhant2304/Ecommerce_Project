let num=5
async function add(){
    let a=10
    let timer=await setTimeout(()=>{
        console.log("Code is Calculating");
    },4000)
    let sum=a+num
    console.log(sum);
}
add()