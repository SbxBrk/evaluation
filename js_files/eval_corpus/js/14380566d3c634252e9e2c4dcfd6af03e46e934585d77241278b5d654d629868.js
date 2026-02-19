
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        class C5 {

        }
FuzzerInjectionPoint(5);
        C5.constructor;
FuzzerInjectionPoint(6);
        const v8 = Math.abs(f1);
FuzzerInjectionPoint(7);
        ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).flat(v8);
FuzzerInjectionPoint(8);
        return f1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v11 = f1();
FuzzerInjectionPoint(11);
    f1(f1, v11, f0);
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    f1();
FuzzerInjectionPoint(14);
    return v11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();