
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(2);
    for (const v12 of ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).flat(a7)) {
FuzzerInjectionPoint(3);
        break;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f5.toString = f5;
FuzzerInjectionPoint(7);
f5(BigInt64Array, f5);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
f5(4, BigInt64Array, 9007199254740992);
FuzzerInjectionPoint(10);