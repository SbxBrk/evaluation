
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    0 = 1277;

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
class C4 {

}
FuzzerInjectionPoint(7);
const v5 = new C4();
FuzzerInjectionPoint(8);
const v6 = new C4();
FuzzerInjectionPoint(9);
v6.b = v6;
FuzzerInjectionPoint(10);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(11);
    const v11 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(12);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(13);
        a13.constructor;
FuzzerInjectionPoint(14);
        return C2;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f12(v6);
FuzzerInjectionPoint(17);
    try { f12(v5); } catch (e) {}
FuzzerInjectionPoint(18);
    return f12(v11);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f7(C4, v3, f7());
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(22);
f7(v5, C4, f7);