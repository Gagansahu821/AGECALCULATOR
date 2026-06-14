function calculateAge(){
    let dob=document.getElementById("DateofBirth").value;
    let dobDate=new Date(dob);
    let currentdate=new Date();
    let age=currentdate.getFullYear()-dobDate.getFullYear();
    let month=currentdate.getMonth()-dobDate.getMonth();

    if(month<0 || (month===0 && currentdate.getDate()<dobDate.getDate())){
        age--;
    }
    document.getElementById("result").textContent="Your age is: "+(age) +"years";
    if(!dob){
        document.getElementById("result").textContent="Please Select your Date of Birth....";
        return;
    }
    if(birthDate>currentdate){
        document.getElementById("result").textContent="Date of Birth cannot be in the future....";
        return;
    }
}