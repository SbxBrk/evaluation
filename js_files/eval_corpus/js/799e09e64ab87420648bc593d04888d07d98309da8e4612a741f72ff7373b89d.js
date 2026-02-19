
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(2);
v0.h = v0;
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
        const v10 = a7.h;
FuzzerInjectionPoint(7);
        a7[1] = a7;
FuzzerInjectionPoint(8);
        return v10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f6(v0);
FuzzerInjectionPoint(11);
    f6(v5);
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f1(f1, f1, f1);
FuzzerInjectionPoint(15);
const v14 = f1(v0, v0, v0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v14, v14, v13);
FuzzerInjectionPoint(18);