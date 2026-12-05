import katex from 'katex';
import type { Root, RootContent } from 'mdast';
import type { VFile } from 'vfile';
// Reject malformed/unsupported LaTeX during the Astro build, rather than quietly
// displaying raw notation. No browser or network needed for this check.
export default function remarkValidateMath(){
  return (tree: Root,file: VFile)=>{
    function walk(node: Root | RootContent){
      if(node.type==='math'||node.type==='inlineMath'){
        try{katex.renderToString(node.value,{displayMode:node.type==='math',throwOnError:true,trust:false,strict:'warn'});}
        catch(error){if (!(error instanceof Error)) throw error; file.fail(`Invalid mathematical notation: ${error.message}`,node.position);}
      }
      if('children' in node)node.children.forEach(walk);
    }
    walk(tree);
  };
}
