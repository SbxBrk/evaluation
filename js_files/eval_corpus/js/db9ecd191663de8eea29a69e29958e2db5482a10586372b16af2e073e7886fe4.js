
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    try { Math.expm1(a3); } catch (e) {}
FuzzerInjectionPoint(5);
    const v8 = Math.log10(Math);
FuzzerInjectionPoint(6);
    const v9 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(7);
    const v11 = [-1000000.0];
FuzzerInjectionPoint(8);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(9);
        try { a13(a14, a14, 1000000.0); } catch (e) {}
FuzzerInjectionPoint(10);
        a15 | a15;
FuzzerInjectionPoint(11);
        a13.caller;
FuzzerInjectionPoint(12);
        const v19 = a15 & a15;
FuzzerInjectionPoint(13);
        v19 - v19;
FuzzerInjectionPoint(14);
        return Math;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f12(f12, C5, v8);
FuzzerInjectionPoint(17);
    return f12(v9, v11, -4);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v23 = f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(22);
f1(1000000.0, f1, v23);