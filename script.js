function analyzeCareer(){
const skills=document.getElementById('skills').value.toLowerCase();
let result='';
if(skills.includes('html')||skills.includes('css')||skills.includes('javascript')){
result=`<h3>Recommended Career: Frontend Developer</h3>
<p>Next Skills: React.js, Git, APIs</p>
<p>Roadmap: JavaScript -> React -> Projects -> Interviews</p>`;
}else{
result=`<h3>Explore Software Development, Data Analytics, or Testing</h3>`;
}
document.getElementById('output').innerHTML=result;
}
