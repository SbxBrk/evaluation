
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-335.1310085801522,-1000000.0,-1000000000000.0];
FuzzerInjectionPoint(2);
const v2 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
const v3 = [-1000000.0];
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    return a7 / -1950;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
const v10 = f4(v2, v3, v1);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
f4(-1950, v1, v10);
FuzzerInjectionPoint(11);