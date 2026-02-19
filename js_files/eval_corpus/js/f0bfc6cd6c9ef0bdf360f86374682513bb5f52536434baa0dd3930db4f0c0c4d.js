
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(2);
v1.h = v1;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
    v6.h = v1;
FuzzerInjectionPoint(6);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
        v6[-268435456] = v6;
FuzzerInjectionPoint(8);
        return a8.h;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(v1);
FuzzerInjectionPoint(11);
    return f7(v6);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(v1, f2, f2);
FuzzerInjectionPoint(14);
f2(v1, -268435456, v1);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);