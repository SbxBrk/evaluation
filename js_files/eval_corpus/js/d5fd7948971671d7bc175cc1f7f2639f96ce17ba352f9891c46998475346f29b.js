
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 14;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
        let v10 = ~([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308])[0];
FuzzerInjectionPoint(7);
        const v11 = v10--;
FuzzerInjectionPoint(8);
        let v12 = v0 / v10;
FuzzerInjectionPoint(9);
        v12--;
FuzzerInjectionPoint(10);
        return v11;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
    return f4(f4, f4, f4);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);