
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2141459482,-1149756010,536870887,-9007199254740992];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    Math.log10();
FuzzerInjectionPoint(4);
    const v7 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
    try { v7.reduceRight(a4); } catch (e) {}
FuzzerInjectionPoint(6);
    const v10 = new Int32Array();
FuzzerInjectionPoint(7);
    v10.h = v10;
FuzzerInjectionPoint(8);
    v10.entries();
FuzzerInjectionPoint(9);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
        a13 << a13;
FuzzerInjectionPoint(11);
        a15 ?? a15;
FuzzerInjectionPoint(12);
        a13 == a13;
FuzzerInjectionPoint(13);
        a15 ?? a15;
FuzzerInjectionPoint(14);
        -a13;
FuzzerInjectionPoint(15);
        return v7;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f12(v0);
FuzzerInjectionPoint(18);
    f12();
FuzzerInjectionPoint(19);
    return a2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1(f1(v0, v0, v0), v0, f1);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);