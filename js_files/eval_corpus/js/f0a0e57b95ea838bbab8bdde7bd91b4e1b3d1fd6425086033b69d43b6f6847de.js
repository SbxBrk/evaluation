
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
        const v9 = -65535 / v7;
FuzzerInjectionPoint(6);
        const v10 = v9 || v7;
FuzzerInjectionPoint(7);
        Math.round();
FuzzerInjectionPoint(8);
        v9 % v10;
FuzzerInjectionPoint(9);
        return f5;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f5());
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);