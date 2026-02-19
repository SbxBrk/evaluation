
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 45934;
FuzzerInjectionPoint(2);
const v3 = v2--;
FuzzerInjectionPoint(3);
v3 !== v3;
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = 1100 / 1100;
FuzzerInjectionPoint(7);
Uint16Array.name;
FuzzerInjectionPoint(8);
const v13 = new Int32Array(f5, f5, Int32Array);
FuzzerInjectionPoint(9);
v13.length = v13;
FuzzerInjectionPoint(10);
const v15 = -2044956526 | v7;
FuzzerInjectionPoint(11);
let v17;
FuzzerInjectionPoint(12);
try { v17 = new BigInt64Array(3200, 1100, v2); } catch (e) {}
FuzzerInjectionPoint(13);
v17.b = v17;
FuzzerInjectionPoint(14);
const v18 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(15);
v18[2] = v18;
FuzzerInjectionPoint(16);
const v19 = v18.fill(-2044956526);
FuzzerInjectionPoint(17);
try { v19.every(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(18);
function f21() {
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
let v22;
FuzzerInjectionPoint(21);
try { v22 = f21.bind(3200); } catch (e) {}
FuzzerInjectionPoint(22);
const v23 = v22();
FuzzerInjectionPoint(23);
v23 ?? v23;
FuzzerInjectionPoint(24);
function f25() {
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
let v26;
FuzzerInjectionPoint(27);
try { v26 = f21.forEach(f25); } catch (e) {}
FuzzerInjectionPoint(28);
v26 ?? v26;
FuzzerInjectionPoint(29);
v15 >>> 256;
FuzzerInjectionPoint(30);
const v30 = 256 & 256;
FuzzerInjectionPoint(31);
const v33 = new Uint32Array(3127);
FuzzerInjectionPoint(32);
try { v33.slice(Uint16Array, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(33);
function f35() {
FuzzerInjectionPoint(34);
    return v33;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
function f36(a37, a38, a39, a40) {
FuzzerInjectionPoint(37);
    const v41 = a37?.constructor;
FuzzerInjectionPoint(38);
    v41.name = v41;
FuzzerInjectionPoint(39);
    let v42;
FuzzerInjectionPoint(40);
    try { v42 = new a39(v30, 256, f36); } catch (e) {}
FuzzerInjectionPoint(41);
    try { v42.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(42);
    const v44 = a40.constructor;
FuzzerInjectionPoint(43);
    try { new v44(v18); } catch (e) {}
FuzzerInjectionPoint(44);
    return a40;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
let v46 = f36(256, 256, BigInt64Array, v33);
FuzzerInjectionPoint(47);
v46[389];
FuzzerInjectionPoint(48);
[v46,f35,...BigInt64Array] = f35();
FuzzerInjectionPoint(49);