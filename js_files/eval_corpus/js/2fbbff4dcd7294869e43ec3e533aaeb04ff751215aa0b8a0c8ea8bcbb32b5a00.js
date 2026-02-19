
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(190);
FuzzerInjectionPoint(2);
gc();
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    v2.toLocaleString("65536");
FuzzerInjectionPoint(5);
} catch(e8) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new Uint32Array(2);
FuzzerInjectionPoint(8);
class C12 {

}
FuzzerInjectionPoint(10);
const v13 = new C12();
FuzzerInjectionPoint(11);
for (let v14 = 0; v14 < 32; v14++) {
FuzzerInjectionPoint(12);
    v13["p" + v14] = v14;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function F17(a19, a20) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    this.g = a19;
FuzzerInjectionPoint(17);
    this.h = a20;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F17(190, 2);
FuzzerInjectionPoint(20);
new F17(2, 2);
FuzzerInjectionPoint(21);
const v23 = new F17(2, 2);
FuzzerInjectionPoint(22);
const t21 = {};
FuzzerInjectionPoint(23);
t21.h = 2;
FuzzerInjectionPoint(24);
const v25 = {};
FuzzerInjectionPoint(25);
v25.h = 2;
FuzzerInjectionPoint(26);
v25.a = v23;
FuzzerInjectionPoint(27);
const v26 = {};
FuzzerInjectionPoint(28);
v26.h = 2;
FuzzerInjectionPoint(29);
v26.a = v23;
FuzzerInjectionPoint(30);
v26.c = v23;
FuzzerInjectionPoint(31);
const v27 = {};
FuzzerInjectionPoint(32);
v27.h = 2;
FuzzerInjectionPoint(33);
v27.a = v23;
FuzzerInjectionPoint(34);
v27.e = 2;
FuzzerInjectionPoint(35);
const v29 = new BigInt64Array(2);
FuzzerInjectionPoint(36);
function f30() {
FuzzerInjectionPoint(37);
    return v2;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v31 = [1000.0,0.737868994902146,1e-15,-1.4361103430272345e+307,1.7976931348623157e+308,0.04298926745029963,-1000000000.0,-447277.6356888679,-127.37692388187588,2.0];
FuzzerInjectionPoint(40);
[0.5181051817228057,609.771058263523,0.22242533976524614,0.35590864422973023,1000000000000.0,1000.0,5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(41);
v29[[962771.9435589439,484.98679973548883,-196.30593403441026,-1.7976931348623157e+308,-2.0,5.0,3.0,2.220446049250313e-16,1000000.0]] = v31;
FuzzerInjectionPoint(42);
new Uint8ClampedArray(255);
FuzzerInjectionPoint(43);
new Uint8Array(3087);
FuzzerInjectionPoint(44);
new Int32Array(6);
FuzzerInjectionPoint(45);
const v43 = [1.1602520168717228e+308,NaN,0.19221390425722107,9.297933006027621e+307,-2.2250738585072014e-308,-Infinity,1.0,-1000000000.0,1000000.0,1.7976931348623157e+308];
FuzzerInjectionPoint(46);
const v45 = { __proto__: Uint8Array, h: v43 };