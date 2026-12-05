import katex from 'katex';
// Reject malformed/unsupported LaTeX during the Astro build, rather than quietly
// displaying raw notation. No browser or network needed for this check.
export default function remarkValidateMath(){
  return (tree,file)=>{
    function walk(node){
      if(node.type==='math'||node.type==='inlineMath'){
        try{katex.renderToString(node.value,{displayMode:node.type==='math',throwOnError:true,trust:false,strict:'warn'});}
        catch(error){file.fail(`Invalid mathematical notation: ${error.message}`,node.position);}
      }
      if(Array.isArray(node.children))node.children.forEach(walk);
    }
    walk(tree);
  };
}
