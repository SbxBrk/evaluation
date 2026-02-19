
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 590;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
        return v0 % ~([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308])[4];
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
    return f3();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);