
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2141459482,-1149756010,536870887,-9007199254740992];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
    try { v6.reduceRight(a5); } catch (e) {}
FuzzerInjectionPoint(5);
    return this.console.trace();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(Int32Array);
FuzzerInjectionPoint(8);
f2(f2, v1, f2);
FuzzerInjectionPoint(9);