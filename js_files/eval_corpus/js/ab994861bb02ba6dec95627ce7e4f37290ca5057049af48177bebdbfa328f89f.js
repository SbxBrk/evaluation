
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = Math.log10();
FuzzerInjectionPoint(4);
const v3 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
const v5 = [-1000000.0];
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    v2 || a9--;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6(f6, C0, v2);
FuzzerInjectionPoint(10);
f6(v3, v5, -4);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
f6(-4, v2, -4);