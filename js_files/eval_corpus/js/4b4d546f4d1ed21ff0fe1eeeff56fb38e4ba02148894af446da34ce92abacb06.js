
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v4 = Math.log10(Math);
FuzzerInjectionPoint(4);
const v5 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
const v7 = [-1000000.0];
FuzzerInjectionPoint(6);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
    a11 >>> a11;
FuzzerInjectionPoint(8);
    const v13 = { h: v7, [2]: 268435456 };
FuzzerInjectionPoint(9);
    return a10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8(f8, C2, v4);
FuzzerInjectionPoint(12);
f8(v5, v7, -4);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(14);
f8(f8, 268435456, v7);