
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v6 = ~([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308])[4];
FuzzerInjectionPoint(3);
    v6++;
FuzzerInjectionPoint(4);
    let v8 = -v6;
FuzzerInjectionPoint(5);
    v8++;
FuzzerInjectionPoint(6);
    v8 > v8;
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const t8 = f0(f0, f0, f0);
FuzzerInjectionPoint(10);
const v12 = t8();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0, v12, v12);
FuzzerInjectionPoint(13);