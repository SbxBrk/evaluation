
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
new C1();
FuzzerInjectionPoint(4);
gc[Set];
FuzzerInjectionPoint(5);
delete gc?.[Set];
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    return a8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f10(a11, a12) {
FuzzerInjectionPoint(10);
    return { h: a12 };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function F14() {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    this.MIN_SAFE_INTEGER = -536870912;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F14();
FuzzerInjectionPoint(17);
function f21() {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
Uint8ClampedArray[Symbol] = f21;
FuzzerInjectionPoint(20);
Uint8ClampedArray[0] = Uint8ClampedArray;
FuzzerInjectionPoint(21);
function f24(a25, a26, a27) {
FuzzerInjectionPoint(22);
    a27.d = WeakMap;
FuzzerInjectionPoint(23);
    class C28 {

    }
FuzzerInjectionPoint(25);
    Math.asinh();
FuzzerInjectionPoint(26);
    Math.log10();
FuzzerInjectionPoint(27);
    [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(28);
    [-1000000.0];
FuzzerInjectionPoint(29);
    [-3099.587885988294,-5.79158585074137,0.5918680702985003,5.0,-329942.55708535353,-1.4076504067982543e+308,-594655.5712312609,-0.0,0.0,0.7815001203468217];
FuzzerInjectionPoint(30);
    [-1.4311068079406039e+308,0.9392473676366538,-1000000000.0,0.9265423972928749,1.0,39286.89608734031,3.0,-4.0,0.0];
FuzzerInjectionPoint(31);
    function f39(a40, a41, a42) {
FuzzerInjectionPoint(32);
        return a26;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const v47 = [];
FuzzerInjectionPoint(35);
    Reflect.apply(Math.round, "o", v47);
FuzzerInjectionPoint(36);
    return f39;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f10.valueOf();
FuzzerInjectionPoint(39);
const v51 = f24(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(40);
f24(v51, v51, v51);
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f24);
FuzzerInjectionPoint(42);
f24(Float32Array, Float32Array, v51);