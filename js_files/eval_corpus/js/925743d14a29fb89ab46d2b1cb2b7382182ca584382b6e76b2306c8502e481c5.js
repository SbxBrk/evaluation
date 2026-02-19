
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        const v5 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
        v5[7] = v5;
FuzzerInjectionPoint(5);
        let v7 = ~v5[4];
FuzzerInjectionPoint(6);
        v7++;
FuzzerInjectionPoint(7);
        return v7 % v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f1();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
    return f1();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);