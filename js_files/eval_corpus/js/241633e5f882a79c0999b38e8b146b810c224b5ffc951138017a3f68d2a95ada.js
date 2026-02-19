
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        for (const v8 of ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).flat(a1)) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        return f2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0);
FuzzerInjectionPoint(12);
f0(f0());
FuzzerInjectionPoint(13);