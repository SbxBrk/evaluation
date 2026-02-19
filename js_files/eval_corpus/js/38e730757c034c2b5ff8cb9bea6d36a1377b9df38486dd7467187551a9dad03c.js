
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [];
FuzzerInjectionPoint(2);
v3.some(BigInt64Array);
FuzzerInjectionPoint(3);
BigInt64Array < v3;
FuzzerInjectionPoint(4);
const v6 = {};
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    function f8(a9) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C10 {

}
FuzzerInjectionPoint(11);
new C10();
FuzzerInjectionPoint(12);
new C10();
FuzzerInjectionPoint(13);
const v13 = new C10();
FuzzerInjectionPoint(14);
v13.length = v13;
FuzzerInjectionPoint(15);
[1,4294967296,-536870912,4,2];
FuzzerInjectionPoint(16);
const v15 = [14,24581,4096,1878761546,65536];
FuzzerInjectionPoint(17);
v15[4] = v15;
FuzzerInjectionPoint(18);
[1590351281,-2147483649];
FuzzerInjectionPoint(19);
new Uint8ClampedArray(126);
FuzzerInjectionPoint(20);
v15.includes();
FuzzerInjectionPoint(21);
-BigUint64Array;
FuzzerInjectionPoint(22);
let v24 = 459;
FuzzerInjectionPoint(23);
-(v24++);
FuzzerInjectionPoint(24);
const v28 = new Uint32Array(512);
FuzzerInjectionPoint(25);
v28[246];
FuzzerInjectionPoint(26);
16 - 16;
FuzzerInjectionPoint(27);
const v33 = [];
FuzzerInjectionPoint(28);
const v34 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(29);
function f35(a36, a37, a38) {
FuzzerInjectionPoint(30);
    a37 ?? a37;
FuzzerInjectionPoint(31);
    a38 ?? a38;
FuzzerInjectionPoint(32);
    a36.e = a36;
FuzzerInjectionPoint(33);
    const v41 = v33 instanceof f35;
FuzzerInjectionPoint(34);
    const v42 = {};
FuzzerInjectionPoint(35);
    v42.e = v42;
FuzzerInjectionPoint(36);
    const v43 = v33.values;
FuzzerInjectionPoint(37);
    let v44;
FuzzerInjectionPoint(38);
    try { v44 = v43(); } catch (e) {}
FuzzerInjectionPoint(39);
    v44 ?? v44;
FuzzerInjectionPoint(40);
    const v48 = new BigInt64Array(46);
FuzzerInjectionPoint(41);
    try { v48.lastIndexOf(v6); } catch (e) {}
FuzzerInjectionPoint(42);
    v42.d = v41;
FuzzerInjectionPoint(43);
    return v33;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f35(v15);
FuzzerInjectionPoint(46);
f35(f35);
FuzzerInjectionPoint(47);
f35(v34);
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(49);
f35(f35);