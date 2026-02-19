
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
C0[9] = C0;
FuzzerInjectionPoint(4);
const v1 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
[-1000000.0];
FuzzerInjectionPoint(6);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    a5.g = a5;
FuzzerInjectionPoint(8);
    a7 >>> a7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(f4);
FuzzerInjectionPoint(11);
f4(v1);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4(f4);