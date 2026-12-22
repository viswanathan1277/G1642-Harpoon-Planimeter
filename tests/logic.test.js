import test from 'node:test';import assert from 'node:assert/strict';import {polygonArea,manhattan,pointInPolygon} from '../src/math.js';
test('shoelace area measures a rectangle in grid units',()=>{assert.equal(polygonArea([{x:1,y:1},{x:5,y:1},{x:5,y:4},{x:1,y:4}]),12);});
test('manhattan distance measures adjacent grid joints',()=>{assert.equal(manhattan({x:2,y:2},{x:3,y:2}),1);});
test('point inclusion recognizes an interior cell center',()=>{assert.equal(pointInPolygon({x:2,y:2},[{x:1,y:1},{x:4,y:1},{x:4,y:4},{x:1,y:4}]),true);});