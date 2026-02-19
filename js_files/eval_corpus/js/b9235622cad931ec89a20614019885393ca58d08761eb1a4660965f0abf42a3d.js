
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        a7.g = Uint8Array;
FuzzerInjectionPoint(5);
        a7.g = a7;
FuzzerInjectionPoint(6);
        return a3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = f6(f6);
FuzzerInjectionPoint(9);
    f6(v5);
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(Uint8Array, f1, Uint8Array);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);