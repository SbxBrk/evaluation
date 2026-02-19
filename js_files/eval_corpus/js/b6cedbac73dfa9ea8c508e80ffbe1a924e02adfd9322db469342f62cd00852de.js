
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 14;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
const v2 = v0--;
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
        try { a7.call(f3); } catch (e) {}
FuzzerInjectionPoint(7);
        const v9 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(8);
        v9[6] = v9;
FuzzerInjectionPoint(9);
        let v11 = ~v9[0];
FuzzerInjectionPoint(10);
        v11--;
FuzzerInjectionPoint(11);
        let v13 = v0 / v11;
FuzzerInjectionPoint(12);
        v13--;
FuzzerInjectionPoint(13);
        return v2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
    f4(f4, f4, f4);
FuzzerInjectionPoint(17);
    return v1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);