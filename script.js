

function findAge() {
    var currDate = new Date();
    var dateData = document.getElementById('dob').value;
    var label = document.getElementById('label');
    var dateObj = new Date(dateData);
    var days = currDate.getDay() - dateObj.getDay();
    var months = currDate.getMonth() -  dateObj.getMonth();
    var years = currDate.getFullYear() - dateObj.getFullYear();
    if(months < 0){
        years = years - 1;
        months += 12;
    }
    label.innerText = `You are ${years} years and ${months} months old`;
}


function authenticate(){
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;
    if(email === 'user' && password === '1234'){
        var otp = Math.floor(Math.random()*10000);
        alert(`Your otp is ${otp}`);
        document.getElementById('email').value = "";
        document.getElementById('password').value = "";
    }
    else{
        alert('wrong password');
    }
}