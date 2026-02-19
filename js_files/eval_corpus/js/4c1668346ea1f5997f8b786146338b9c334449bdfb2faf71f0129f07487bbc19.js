
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    let v9;
FuzzerInjectionPoint(5);
    try { v9 = Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(6);
    v9 ?? v9;
FuzzerInjectionPoint(7);
    const v11 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(8);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(9);
        a13.g = v9;
FuzzerInjectionPoint(10);
        a13.g = a13;
FuzzerInjectionPoint(11);
        const v17 = new Int32Array();
FuzzerInjectionPoint(12);
        function f18(a19, a20, a21) {
FuzzerInjectionPoint(13);
            v17[2.220446049250313e-16] = "1000";
FuzzerInjectionPoint(14);
            a21 ?? a21;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f18();
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f12(v11);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);
const v26 = f5();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(23);
const v27 = f5(v26, f5, f5);
FuzzerInjectionPoint(24);
v27 ?? v27;