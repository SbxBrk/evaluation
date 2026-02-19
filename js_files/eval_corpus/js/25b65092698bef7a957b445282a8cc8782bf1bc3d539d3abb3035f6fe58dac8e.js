
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
    try { v6.some(a3); } catch (e) {}
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        a9[1] = a9;
FuzzerInjectionPoint(7);
        a9.g = Uint8Array;
FuzzerInjectionPoint(8);
        return f2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8(v0);
FuzzerInjectionPoint(11);
    f8(v6);
FuzzerInjectionPoint(12);
    return a4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(v0, f2, v0);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);