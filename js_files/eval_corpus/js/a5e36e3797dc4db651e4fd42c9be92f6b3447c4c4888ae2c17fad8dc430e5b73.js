
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    a3.arguments;
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(f2);
FuzzerInjectionPoint(7);
f2(v1);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(f2, 268435456);
FuzzerInjectionPoint(10);