var express = require('express');
var router = express.Router();

router.get('/', function(req,res){
  res.render('index',{title:'Downtown Donuts'});
});

router.get('/menu', function(req,res){
  res.render('menu',{title:'Menu'});
});

router.get('/about', function(req,res){
  res.render('about',{title:'About Us'});
});

router.get('/comments', function(req,res){
  req.db.query('SELECT * FROM comments ORDER BY id DESC;', (err,results)=>{
    if(err) return res.status(500).send("DB Error");
    res.render('comments',{title:'Customer Comments', comments:results});
  });
});

router.post('/comments/create', function(req,res){
  const {name,message}=req.body;
  req.db.query('INSERT INTO comments (name,message) VALUES (?,?);',
    [name,message],
    (err)=>{ if(err) return res.status(500).send("DB Error"); res.redirect('/comments'); }
  );
});

router.post('/comments/delete', function(req,res){
  const {id}=req.body;
  req.db.query('DELETE FROM comments WHERE id=?;',
    [id],
    (err)=>{ if(err) return res.status(500).send("DB Error"); res.redirect('/comments'); }
  );
});

module.exports=router;
