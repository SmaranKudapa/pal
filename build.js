// Puts the files in src/ together into one page: public/index.html. No packages needed.
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/src/'+f,'utf8'),b=f=>'data:image/jpeg;base64,'+fs.readFileSync(__dirname+'/src/'+f).toString('base64');
const js=['shapes.js','equation.js','ink.js','data.js','solver.js','draw.js','app.js'].map(r).join('\n').replace('/*HOMEWORK*/',()=>b('homework.jpg')).replace('/*PHOTO*/',()=>"const PAGEPIC='"+b('sample-page.jpg')+"';\n"+r('photo.js'));
const html=r('page.html').replace('<!--CSS-->',()=>'<style>\n'+r('style.css')+'</style>').replace('<!--JS-->',()=>'<script>\n{\n'+js+'}\n</script>\n');
fs.mkdirSync(__dirname+'/public',{recursive:true});fs.writeFileSync(__dirname+'/public/index.html',html);console.log('public/index.html',Math.round(html.length/1024)+' KB');
