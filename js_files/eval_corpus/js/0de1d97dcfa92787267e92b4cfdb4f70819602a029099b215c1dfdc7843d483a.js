
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
    v6.g = a2;
FuzzerInjectionPoint(6);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
        a8.g = v5;
FuzzerInjectionPoint(8);
        const v12 = new Int32Array(a3, a10, a10);
FuzzerInjectionPoint(9);
        return v12;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f7.g = v5;
FuzzerInjectionPoint(12);
    f7.g = a2;
FuzzerInjectionPoint(13);
    f7(f7);
FuzzerInjectionPoint(14);
    f7(v6);
FuzzerInjectionPoint(15);
    return Uint8Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f1(f1, Uint8Array, f1);
FuzzerInjectionPoint(18);
f1(v15, v15, v15);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);