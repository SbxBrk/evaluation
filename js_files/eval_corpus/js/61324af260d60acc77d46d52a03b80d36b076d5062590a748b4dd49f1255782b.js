
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v6 = Math.log10(Math);
FuzzerInjectionPoint(5);
    const v7 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(6);
    const v9 = [-1000000.0];
FuzzerInjectionPoint(7);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
        for (let i16 = 0, i17 = 10; a13 < i17; i17--) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return a12;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10(f10, C4, v6);
FuzzerInjectionPoint(13);
    f10(v7, v9, -4);
FuzzerInjectionPoint(14);
    return C4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v26 = f0();
FuzzerInjectionPoint(17);
f0(f0, v26, f0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(v26, f0, v26);