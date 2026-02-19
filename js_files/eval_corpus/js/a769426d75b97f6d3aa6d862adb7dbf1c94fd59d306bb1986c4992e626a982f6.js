
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Uint32Array();
FuzzerInjectionPoint(3);
    return v3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Float64Array.toString = f1;
FuzzerInjectionPoint(6);
const v4 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    const t7 = Float64Array.toString;
FuzzerInjectionPoint(9);
    const v10 = new t7(a8, a7, a7, f5);
FuzzerInjectionPoint(10);
    a6.g = a6;
FuzzerInjectionPoint(11);
    return v10 / a8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(f5);
FuzzerInjectionPoint(14);
f5(v4);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
f5(f5);
FuzzerInjectionPoint(17);