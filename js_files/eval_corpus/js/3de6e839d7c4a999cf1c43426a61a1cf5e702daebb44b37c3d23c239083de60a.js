
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2141459482,-1149756010,536870887,-9007199254740992];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
    try { v5.reduceRight(a4); } catch (e) {}
FuzzerInjectionPoint(5);
    const v10 = {

        set g(a9) {
FuzzerInjectionPoint(7);
        },

        d: -256,

    };
FuzzerInjectionPoint(10);
    let v12 = undefined;
FuzzerInjectionPoint(11);
    v10.d += -2057996642;
FuzzerInjectionPoint(12);
    function f13(a14, a15) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    v12 = f13;
FuzzerInjectionPoint(15);
    return a3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1(f1, v0, f1);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1(f1, v0, f1);