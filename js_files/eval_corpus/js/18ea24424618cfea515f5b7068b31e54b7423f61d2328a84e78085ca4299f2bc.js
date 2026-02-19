
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8,1406611002,14614,1000,127,8,-34543,9007199254740991];
FuzzerInjectionPoint(2);
const v1 = [58143,-2147483648,-13,-1916805993,30775,536870889,1073741823];
FuzzerInjectionPoint(3);
const v2 = [14];
FuzzerInjectionPoint(4);
try { v2.some(v0); } catch (e) {}
FuzzerInjectionPoint(5);
v1[1] = v1;
FuzzerInjectionPoint(6);
[v0,v0,v1];
FuzzerInjectionPoint(7);
BigInt64Array.prototype = BigInt64Array;
FuzzerInjectionPoint(8);
new BigInt64Array(129);
FuzzerInjectionPoint(9);
41 != 41;
FuzzerInjectionPoint(10);
try { Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(11);
const v15 = {};
FuzzerInjectionPoint(12);
v15[0] = v15;
FuzzerInjectionPoint(13);
function f16() {
FuzzerInjectionPoint(14);
    let v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(15);
    v17--;
FuzzerInjectionPoint(16);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(17);
        v19 + v19;
FuzzerInjectionPoint(18);
        v17[v19];
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    -4294967295 != -4294967295;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f16.prototype;
FuzzerInjectionPoint(23);
const v25 = f16();
FuzzerInjectionPoint(24);
v25 ?? v25;
FuzzerInjectionPoint(25);
f16();
FuzzerInjectionPoint(26);
3914 >>> 3914;
FuzzerInjectionPoint(27);
new Int32Array(3914, v1, Float64Array);
FuzzerInjectionPoint(28);
const v33 = new Int32Array(3914);
FuzzerInjectionPoint(29);
v33.findLastIndex(f16);
FuzzerInjectionPoint(30);
let v35 = v33[2296];
FuzzerInjectionPoint(31);
v35--;
FuzzerInjectionPoint(32);
const v38 = new Uint8ClampedArray();
FuzzerInjectionPoint(33);
v38.slice(undefined, v1);
FuzzerInjectionPoint(34);
Int8Array.name;
FuzzerInjectionPoint(35);
Int8Array >>> Int8Array;
FuzzerInjectionPoint(36);