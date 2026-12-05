import { test } from 'node:test';
import assert from 'node:assert/strict';
import {pairs,cycle,degrees,lineEdges,intersection,choose,johnsonBfs,planarBound,dot} from '../src/lib/graph.mjs';
test('complete graph and cycle',()=>{assert.equal(pairs(8).length,28);assert.deepEqual(degrees(5,cycle(5)),[2,2,2,2,2]);});
test('line graph examples',()=>{assert.deepEqual(lineEdges([[0,1],[1,2],[2,3]]),[[0,1],[1,2]]);assert.equal(lineEdges([[0,1],[0,2],[0,3],[0,4]]).length,6);assert.equal(lineEdges(cycle(5)).length,5);});
test('Johnson BFS, distances, and path adjacency for all explorer values',()=>{for(let k=2;k<=6;k++){const x=johnsonBfs(k);assert.equal(x.order,choose(2*k+1,k));assert.equal(x.diameter,Math.max(2,Math.ceil(k/2)));for(const {r,distance,path} of x.results){const t=k-r;assert.equal(distance,t===1?2:Math.ceil(t/2));assert.equal(path.length,distance+1);assert.equal(intersection(path[0],path.at(-1)).length,r);for(let i=1;i<path.length;i++)assert.equal(intersection(path[i-1],path[i]).length,k-2);}}});
test('planarity and dot product',()=>{assert.equal(planarBound(5,3),9);assert.equal(planarBound(6,4),8);assert.equal(planarBound(10,5),40/3);assert.equal(dot([1,2],[2,-1]),0);});
