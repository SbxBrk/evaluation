
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(2);
const v1 = /abc?/musg;
FuzzerInjectionPoint(3);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = a4.flags;
FuzzerInjectionPoint(6);
    v6[1] !== v6;
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f3(v1);
FuzzerInjectionPoint(10);
try { v9(v0); } catch (e) {}
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(v2);
FuzzerInjectionPoint(13);