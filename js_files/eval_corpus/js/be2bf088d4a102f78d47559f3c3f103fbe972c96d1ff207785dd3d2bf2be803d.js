
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
const v2 = [-1000000.0];

function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
    const v7 = a5?.toString;
FuzzerInjectionPoint(7);
    try { new v7(); } catch (e) {}
FuzzerInjectionPoint(8);
    const v9 = a4.caller;
FuzzerInjectionPoint(9);
    v9 ?? v9;
FuzzerInjectionPoint(10);
    a4.g = a4;
FuzzerInjectionPoint(11);
    a6 / a6;
FuzzerInjectionPoint(12);
    return a5;

}
FuzzerInjectionPoint(14);
const v12 = f3(f3, C0);
FuzzerInjectionPoint(15);
v12.d = v12;
FuzzerInjectionPoint(16);
f3(v1, v2);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(18);
f3(f3);