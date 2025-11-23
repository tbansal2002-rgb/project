var express=require("express");
var mysql=require("mysql");
var fileupload=require("express-fileupload");

var app=express();

app.listen(2022,function(){
    console.log("My server is active now");
})
var dbConfiguration={
    host:"localhost",
    user:"root",
    password:"",
    database:"nodeproject",
}
var refdB=mysql.createConnection(dbConfiguration);
refdB.connect(function(errKuch)
{
    if(errKuch)
    console.log(errKuch);
    else
    console.log("connected to server............");
})
app.get("/",function(req,resp){
    var Path=process.cwd()+"/public/index.html";
      resp.sendFile(Path);
  
  })
  
  app.get("/lh",function(req,resp){
    var path=process.cwd()+"/public/login-modal";
    resp.sendFile(path);
})
//============ANGULAR============================
app.get("/angular",function(req,resp){
    var Path=process.cwd()+"/public/adminpannel.html";
      resp.sendFile(Path);
  
  })
//======================================  
app.get("/signup-process",function(req,resp){
    // console.log(req.query);
    var {xEmail,ypwd,ztype}=req.query;
    //var xhttp = new XMLHttpRequest(x,y);
     //resp.send("signed successfully");
   // var x=req.query.nEmail;
    //resp.send("welcome:"+x+" password="+y); 
   
    var aryData=[xEmail,ypwd,ztype];
    // console.log(aryData);
    refdB.query("insert into users values(?,?,?,current_date())",aryData,function(errKuch)
    {

        if(errKuch)
        resp.send(errKuch.toString());
        else
        resp.send("succesfully saved.......");
    
    })
})

app.use(express.static("public"));
app.get("/login-here",function(req,resp)
{
    //console.log(req.query);
    var {x,y}=req.query;
    //var xhttp = new XMLHttpRequest(x,y);

    // resp.send("logged successfully");
   // var x=req.query.nEmail;
    //resp.send("welcome:"+x+" password="+y); 
   
    var ary=[x,y];
   // console.log(ary);
    refdB.query("select * from users where email=? and password=?",ary,function(err,tableJSON)
    {
        if(err)
        resp.send(err.toString());
        else
        { 
            console.log(tableJSON);
            resp.send(tableJSON);
         
        }

    })
})
// used for pic by post method 
app.use(express.urlencoded({extended:true}));
app.use(fileupload());
/*app.post("/profile-process",funtion(req,resp)
{
      //console.log(req.files.profilepic.name);
       // console.log(req.body);

        var project=process.cwd()+"/public/uploads/"+req.files.inputZip.name;
        req.files.inputZip.mv(project);
        //-=-=-=--=-=-=--==-=-=-=-==-==-=-=-=-=--=-=
        var {Name}=req.body;

        var fileName=txtEmail+"_"+req.file.inputZip.name;
        refdB.query("insert into nodeproject")
        if(err)
        resp.send(err.toString());
        else
        resp.send("Data saved")
})*/

app.post("/profile-process",function(req,resp)
{
    console.log(req.body);
     var project=process.cwd()+"/public/uploads/" + req.files.profile.name;
        req.files.profile.mv(project);
        //-=-=-=--=-=-=--==-=-=-=-==-==-=-=-=-=--=-=
        var project1=process.cwd()+"/public/uploads/" + req.files.validid.name;
        req.files.validid.mv(project1);
        var {Email,Name,Contact,Age,Address,city,blood,gender,example}=req.body;
        

        var fileName=req.files.profile.name;
        var fileName1=req.files.validid.name;
        var ary=[Email,Name,Contact,Age,Address,city,blood,gender,fileName,fileName1,example];
        refdB.query("insert into donarprofile values(?,?,?,?,?,?,?,?,?,?,?)",ary,function(err)
        {
            if(err)
                resp.send(err.toString());
            else
                resp.send("Data saved");
        })
        
})
app.get("/jsonFetchProfile",function(req,resp)
{
    console.log(req.query);
    var {emailx}=req.query;
    //var x=req.query.nEmail;
    //resp.send("Welcme:"+x+"  Password="+y);
    var ary=[emailx];
    refdB.query("select * from donarprofile where email=?",ary,function(err,tableJSON)
    {
        if(err)
            resp.send(err.toString());
        else
            resp.send(tableJSON);
        // console.log(tableJSON);
    });
   
})
/*
app.post("/profile-update",function(req,resp)
{
    console.log(req.body);
    var {txtEmail,inputFirst,inputLast,inputContact,inputgender,inputage,txtAddr,inputLandMark,inputCity,state,inputZip,blood}=req.body;
    var fileName1=txtEmail+"-"+req.files.proof.name;
    var desPath=process.cwd()+"/public/uploads/"+fileName1;
       req.files.proof.mv(desPath);

    var fileName2=txtEmail+"-"+req.files.profilePic.name;
    var desPath=process.cwd()+"/public/uploads/"+fileName2;
    req.files.profilePic.mv(desPath);
    

 var aryData=[inputFirst,inputLast,inputContact,inputgender,inputage,txtAddr,inputLandMark,inputCity,state,inputZip,fileName1,fileName2,blood,txtEmail];//according to table cols sequence
 console.log(aryData);
 refDB.query("update userredlife set first=?,last=?,contact=?,gender=?,age=?,address=?,landmark=?,city=?,state=?,zip=?,proof=?,profilepic=?,blood=? where email=?",aryData,function(errKuch)
 {

     if(errKuch)
         resp.send(errKuch.toString());
         else
         resp.send("saved Successfullyyy ");
 })   
})
*/
//---------------profile update---------------------
app.post("/profile-update",function(req,resp)
{
   // console.log("/////");
    console.log(req.body);
    var {Email,Name,Contact,Age,Address,city,blood,gender,example}=req.body;
    var fileName=Email+"-"+req.files.profile.name;
    var desPath=process.cwd()+"/public/uploads/"+fileName;
    req.files.profile.mv(desPath);
     
    var fileName1=Email+"-"+req.files.validid.name;
    var desPath1=process.cwd()+"/public/uploads/"+fileName1;
    req.files.validid.mv(desPath1);
    

    var ary=[Name,Contact,Age,Address,city,blood,gender,fileName,fileName1,example,Email];
    console.log(ary);
    refdB.query=("update donarprofile set name=?,contactno=?,age=?,address=?,city=?,bloodgroup=?,gender=?,profilepic=?,validid=?,disease=? where email=?",ary,function(err)
    {
           if(err)
           resp.send(err.toString());
           else
           resp.send("updated successfully..........");
    })
})
/////link donars info page 
app.use(express.urlencoded({extended:true}));
app.post("/donerentry",function(req,resp)
{
    console.log(req.body);
    var {inputEmail,date,occasion,Address,city}=req.body;
    var fileName=req.files.certificate.name;
    var project=process.cwd()+"/public/uploads/"+req.files.certificate.name;
    req.files.certificate.mv(project); 
    
    

 var aryData=[inputEmail,date,occasion,Address,city,fileName];//according to table cols sequence
 console.log(aryData);
 refdB.query("insert into donarsinfo values(?,?,?,?,?,?)",aryData,function(errKuch)
 {

     if(errKuch)
         resp.send(errKuch.toString());
         else
         resp.send("saved Successfullyyy ");
 })
})
/*
app.get("/setting-process",function(req,resp)
{
   // console.log("/////////////");
    console.log(req.query);
    var {email,opwd,npwd1}=req.query;

    var ary=[npwd1,email,opwd];
    console.log(ary);
    refDB.query("update usersgzs set password=? where email=? and password=?",ary,function(err)
    {
           if(err)
           resp.send(err);
           else
           resp.send("updated successfully..........");
    })
}) 
*/
//===========================settings===========================================================================
app.get("/setting-process",function(req,resp)
{
   // console.log("/////////////");
    console.log(req.query);
    var {email,opwd,npwd1}=req.query;
         
    var ary=[npwd1,email,opwd]; 
     var array=[email,opwd];
    console.log(ary);
    refdB.query=("select * from users  where email=? and password=?",array,function(err,table)
    {
           if(err)
           resp.send(err.toString());
           else
           {    
                  if(table.length==0){
                    resp.send("Old pasword is wrong");
                  }
                  else{
                    refdB.query("update users set password=? where email=? and password=? ",ary,function(err){
                             
                        if(err) 
                         resp.send(err.toString()); 
                         else 
                          resp.send("updated sucessfully....");
                    })
                  }
           }
    })
})

app.get("/fetchall",function(req,resp){
    refdB.query("select * from donarprofile",function(err,table){
        if(err)
        resp.send(err.toString());
        else
        resp.send(table);
    })
})
app.get("/delete-record",function(req,resp)
{
  var {email}=req.query;
  var ary=[email];
  refdB.query("delete from donarprofile where email=?",ary,function(err)
  {
     if(err)
     resp.send(err.toString());
     else
     resp.send("Record Deleted");
  });
})
app.get("/fetch-cities",function(req,resp)
{
   refdB.query("select distinct city from donarprofile",function(err,table)
   {
       if(err)
       resp.send(err.toString());
       else
       resp.send(table);
   })
})

app.get("/fetch-blood",function(req,resp)
{
    console.log(req.query.city);
   refdB.query("select distinct bloodgroup from donarprofile where city=?",[req.query.city],function(err,table)
   {
    if(err)
    resp.send(err.toString());
    else
      resp.send(table);
   })
})

app.get("/fetch-card",function(req,resp)
{
    console.log(req.query);
    var {email}=req.query;
    var arr=[email];

  //  console.log(req.query.city);
   refdB.query("select *  from donarprofile where email=?",arr,function(err,table)
   {
    if(err)
    resp.send(err.toString());
    else
      resp.send(table);
   })
})
app.get("/fetch-available",function(req,resp)
{
    // console.log(req.query);
    var {city,blood}=req.query;
    var arr=[city,blood];

  //  console.log(req.query.city);
   refdB.query("select *  from donarprofile where city=? and blood=?",arr,function(err,table)
   {
    if(err)
    resp.send(err.toString());
    else
      resp.send(table);
   })
})

app.post("/needyprofile",function(req,resp){
    console.log(req.body);
    var{fname,lname,Email,gender,Address,Mobile,Alternate,City,State,Ids}=req.body;
    var path=Email+" "+req.files.sidp.name;
    var fileName=process.cwd()+"/public/uploads/"+path;
    //var project=process.cwd()+"/public/uploads/"+req.files.sidp.name;
    req.files.sidp.mv(fileName);
    var ary=[fname,lname,Email,gender,Address,Mobile,Alternate,City,State,fileName];
    refdB.query("insert into patientprofile values(?,?,?,?,?,?,?,?,?,?)",ary,function(err)
    {
       if(err)
       resp.send(err.toString());
       else
       resp.send("Saved Successfully");
    })
})



