
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = a2.entries;
FuzzerInjectionPoint(4);
    try { v5(f1, v5); } catch (e) {}
FuzzerInjectionPoint(5);
    const v7 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(6);
    const v8 = [348.8277428642059];
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(8);
        const v14 = { __proto__: v8 };
FuzzerInjectionPoint(9);
        return v7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1(f1(v0));
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(Array);
FuzzerInjectionPoint(16);