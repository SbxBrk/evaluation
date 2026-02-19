
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    Array(122).indexOf();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float32Array.constructor = f1;
FuzzerInjectionPoint(5);
const t4 = Float32Array.constructor;
FuzzerInjectionPoint(6);
t4();
FuzzerInjectionPoint(7);
const v8 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(8);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(9);
    a10.g = a12;
FuzzerInjectionPoint(10);
    a10.g = a10;
FuzzerInjectionPoint(11);
    return a12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f9(f9);
FuzzerInjectionPoint(14);
f9(v8);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(16);
f9(f9);
FuzzerInjectionPoint(17);