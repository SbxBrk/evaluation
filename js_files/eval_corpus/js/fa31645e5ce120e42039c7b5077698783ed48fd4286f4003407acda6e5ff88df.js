
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v9 = 590 % ~([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308])[4];
FuzzerInjectionPoint(4);
        return v9 << v9;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
    f2(f1, 590, 590);
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);