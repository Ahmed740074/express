// Question 1
// Eevent loop => لتعمل العمليات الغير متزامنه node js هي ءالية تنفيز الكود الاساسي تنفيز الكود الاساسي في ال 


// Question 2
// libuv =>للمهام الثقيله thread bool و وهي المسؤوله عن عمليات الادخال ولأخراج وتوف ال node.jsفي ال event loopتوفر ال c هي مكتبة متعددت المنصات صنعة بلغة ال


// Question 3
// nodejs async =>Call Stack عندما يفرغ ال  event loop لتنفز في الطابور  عبر الcallback الرئيسي  وتنفز المهمه في الطابور في الخلفيه ثم توضع داخل دالةthread دون تعطيل ال callback ونظام التشغيل مع ال libuv المهمه ال nodejs يمرر ال 


// Question 4
// الفرق بين ال call stack والEvent Queue و Event loop
// 1 =>Call Stack = يسجل الدوال قيد التنفيز حاليان في النظام ;
// 2 =>Event Queue =الاماكن التي تنتظر فيها الدوال حتى يحين دورها 
// 3 =>event loop =لتنفز اليها الماهم الجاهزه عندما يكون فارغن call stack المكان المسؤل عن مراقبة ونقل ال


// Question 5
// thread pool =>  لتنفز بعض العمليات التي تحتاج الي معلجه الخلفيه مثل عمليات الملفات والتشفير libuv هو مجموعه من الخيوط تستخدمها مكتبة 
// * threads 4 الحجم الأفتراضي
// * UV_THREADPOOL__SIZE يمكن ضبط حجمه ب



// Question 6
// * Blocking => event loop عميليه تمنع تنفيز التعليمات التي تحتاج تنتهي ممايؤدي ال تعطيل ال 
// * Non-Blocking =>callbacks , Promises , async/awit عميله تسمح بتنفيز التعليمات لأخرى دون انتظار تنفيز العمليه ويتم التعامل معها لاحقن بستخدم ال    

const express = require('express');
const path = require('path');
const fs = require('fs');
const { rejects } = require('assert/strict');

const app = express();
app.use(express.json());

const pathUser = path.resolve(__dirname, 'users.json');
function getUser(){
    return new Promise((resolve,reject)=>{
        fs.readFile(pathUser, 'utf8', (error, data)=>{
            if (error) {
                if (error.code === 'ENOENT') {
                    return resolve([]);
                }
                return reject(error);
            }

            if (!data.trim()) {
                return resolve([]);
            }

            try {
                const users = JSON.parse(data);
                resolve(Array.isArray(users) ? users : []);
            } catch (parseError) {
                reject(parseError);
            }
        });
    })
}
let idCounter =1;
function addUser(userData){
  return new Promise((resolve,reject)=>{
        const writeStream = fs.createWriteStream(pathUser,{encoding:"utf8"});
        writeStream.on('finish',resolve);
        writeStream.on('error',reject);
        writeStream.end(JSON.stringify(userData, null, 2));
    })
}


// user Add 1
app.post('/users',async (req,res,next)=>{
const {age,name,email} = req.body;
const users= await getUser();
const userIndex = users.findIndex((t)=> t.email === email);
console.log(userIndex);

if(userIndex ===-1){
    const maxId = users.reduce((max,u)=>((Number(u.id)) > max ? Number(u.id) : max),0)
     id =maxId+1
    users.push(
       {age,name,email ,id:id} 
    );
    await addUser(users);
   return res.status(201).json({message:"user add sucsessfully"});
}else{
   return res.status(404).json({message:"user add Error"});

}


});
// user Update 2
app.patch('/users/:id',async (req,res,next)=>{
const id = Number(req.params.id);

const {age,name,email} = req.body;
const users = await getUser();
const userIndex = users.findIndex((user) => user.id === id);

if (userIndex === -1) {
    return res.status(404).json({message:"user not found"});
}

users[userIndex] = {
   age:age,name:name,email:email,id:id
};

await addUser(users);
return res.status(200).json({message:"user updated successfully"});
});

// user delete 3
app.delete('/users{/:id}',async (req,res,next)=>{
const id = Number(req.params.id);

// const {id} = req.body;
const users = await getUser();
const userIndex = users.findIndex((user) => user.id === id);

if (userIndex === -1) {
    return res.status(404).json({ "message": "User ID not found." });
}

users.splice(userIndex,1);

await addUser(users);
return res.status(200).json({ message: "User deleted successfully." });
});

// user search 4
app.get('/users/getByName',async (req,res,next)=>{
const {name} =req.query    

const users= await getUser();
const userIndex = users.findIndex((t)=> t.name === name);
console.log(userIndex);

if(userIndex >-1){
   return res.status(201).json(users[userIndex]);
}else{
   return res.status(404).json({ message: "User name not found." });

}


});

// get Users All 5
app.get('/users',async (req,res,next)=>{
const users= await getUser();

if(users.length >0){
   return res.status(201).json(users);
}else{
   return res.status(404).json({message:"user add Error"});

}


});

// filter 6
app.get('/users/filter',async (req,res,next)=>{
    
 const age =Number(req.query.minAge);
const users= await getUser();
 const filteredUsers = users.filter(user => user.age >= age);


if(filteredUsers){  
    
   return res.status(201).json(filteredUsers);
}else{
   return res.status(404).json({ message: "no user found" });
}
});

// search by id 7
app.get('/users/:id',async (req,res,next)=>{
const id = Number(req.params.id);


const users = await getUser();
const userIndex = users.findIndex((user) => user.id === id);


if (userIndex === -1) {
    return res.status(404).json({message:"user not found"});
}

return res.status(200).json(users[userIndex]);
});

const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`server append Listner`);
    
})