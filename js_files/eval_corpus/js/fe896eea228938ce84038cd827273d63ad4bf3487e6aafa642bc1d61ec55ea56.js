
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    g;

}
FuzzerInjectionPoint(4);
const v1 = new C0();
FuzzerInjectionPoint(5);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(6);
    const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(7);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
        a8.b = a8;
FuzzerInjectionPoint(9);
        return f2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    try { f7(v1); } catch (e) {}
FuzzerInjectionPoint(12);
    f7(v6);
FuzzerInjectionPoint(13);
    return f2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f2(v1, v1, f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2(v13, C0, C0);