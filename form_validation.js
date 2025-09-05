document.getElementById('submitButton').addEventListener('click',function(){
    
    var Name=document.getElementById('name').value;
    console.log(Name);

    var mobileNumber=document.getElementById('mobileNumber').value;
    console.log(mobileNumber);

    var mailId=document.getElementById('email').value;
    console.log(mailId);

    var gender=document.querySelector('input[name="gender"]:checked');
    console.log(gender.value);

    var degree=document.getElementById('degree').value;
    console.log(degree);

    var dept=document.getElementById('dept').value;
    console.log(dept);
    
    if(Name===''){
        document.getElementById('nameAlert').style.visibility= 'visible';
    }
    if(mobileNumber.length !== 10 || isNaN(mobileNumber) ){
        document.getElementById('mobileNumberAlert').style.visibility='visible';
    }
    if(mailId==='' || !mailId.includes('@') || !mailId.includes('.')){
        document.getElementById('mailAlert').style.visibility='visible';
    }        
    if(!gender){
        document.getElementById('genderAlert').style.visibility='visible';
    }
    if(degree==="" ){
        document.getElementById('degreeAlert').style.visibility='visible';
    }
    if(dept===""){
        document.getElementById('deptAlert').style.visibility='visible';
    }

    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    let selectedSkills = [];

    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
               selectedSkills.push(checkboxes[i].value);
         }
    }
    console.log(selectedSkills);

    if (selectedSkills.length === 0) {
         document.getElementById('skillAlert').style.visibility='visible';
    }

    else{
        alert('submitted sucessfully');

        const formData = [
            { Field: 'Name', Value: Name },
            { Field: 'Mobile', Value: mobileNumber },
            { Field: 'Email', Value: mailId },
            { Field: 'Gender', Value: gender.value },
            { Field: 'Degree', Value: degree },
            { Field: 'Department', Value: dept },
            { Field: 'Skills', Value: selectedSkills.join(',') }
        ];

         const singleRowData = formData.reduce((acc, { Field, Value }) => {
          acc[Field] = Value;
          return acc;
         }, {});

        console.table([singleRowData]);
    }
});
