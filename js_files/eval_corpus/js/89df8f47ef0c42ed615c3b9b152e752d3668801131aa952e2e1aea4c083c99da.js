
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
        a3.g = a3;
FuzzerInjectionPoint(5);
        try { a3(); } catch (e) {}
FuzzerInjectionPoint(6);
        a3.e = a3;
FuzzerInjectionPoint(7);
        a3.g = a3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2(f2);
FuzzerInjectionPoint(10);
    return f2(v1);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);