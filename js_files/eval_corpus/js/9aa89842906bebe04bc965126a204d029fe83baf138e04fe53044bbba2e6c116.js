
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        const v7 = Math.sin(v0);
FuzzerInjectionPoint(5);
        const v10 = (-65535 / v7) || v7;
FuzzerInjectionPoint(6);
        v10 >>> v10;
FuzzerInjectionPoint(7);
        return f5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f5());
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
const v14 = f1();
FuzzerInjectionPoint(14);
f1(v14, f1, v14);
FuzzerInjectionPoint(15);