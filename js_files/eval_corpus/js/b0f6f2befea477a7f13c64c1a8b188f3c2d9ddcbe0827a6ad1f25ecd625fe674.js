
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 14;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
        let v11 = v0 / -(~([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308])[0]);
FuzzerInjectionPoint(6);
        return v11--;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
    return f3(f3, f3, f3);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);