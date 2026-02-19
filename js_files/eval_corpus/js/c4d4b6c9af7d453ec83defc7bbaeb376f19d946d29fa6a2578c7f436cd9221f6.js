
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-335.1310085801522,-1000000.0,-1000000000000.0];
FuzzerInjectionPoint(2);
const v1 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
const v2 = [-1000000.0];
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    const v7 = a6 & a6;
FuzzerInjectionPoint(6);
    v7 / v7;
FuzzerInjectionPoint(7);
    a6 / a6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3(v1, v2, v0);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);