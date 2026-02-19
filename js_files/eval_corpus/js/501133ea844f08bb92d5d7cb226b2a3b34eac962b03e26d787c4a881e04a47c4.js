
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    g;

}
FuzzerInjectionPoint(4);
const v1 = new C0();
FuzzerInjectionPoint(5);
const v2 = new C0();
FuzzerInjectionPoint(6);
v2.b = v2;
FuzzerInjectionPoint(7);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(8);
    let v8;
FuzzerInjectionPoint(9);
    try { v8 = Uint8Array(a5, a5, a5); } catch (e) {}
FuzzerInjectionPoint(10);
    const v9 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(11);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(12);
        a11.g = v8;
FuzzerInjectionPoint(13);
        a11.g = a11;
FuzzerInjectionPoint(14);
        try { Int32Array(v2); } catch (e) {}
FuzzerInjectionPoint(15);
        return v1;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    try { f10(v1); } catch (e) {}
FuzzerInjectionPoint(18);
    f10(f10);
FuzzerInjectionPoint(19);
    f10(v9);
FuzzerInjectionPoint(20);
    return v9;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f4(C0, f4(), C0);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(24);
f4();