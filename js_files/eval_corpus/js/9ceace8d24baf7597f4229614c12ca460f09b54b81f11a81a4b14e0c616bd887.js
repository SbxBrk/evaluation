
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(2);
v0.h = v0;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        a8[1] = a8;
FuzzerInjectionPoint(7);
        let v11;
FuzzerInjectionPoint(8);
        try { v11 = a9.reduce(); } catch (e) {}
FuzzerInjectionPoint(9);
        a8.g = Uint8Array;
FuzzerInjectionPoint(10);
        return v11;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f7(v0, v0);
FuzzerInjectionPoint(13);
    f7(v6);
FuzzerInjectionPoint(14);
    return a3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2(f2, Uint8Array, f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);