
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
    v6.g = a4;
FuzzerInjectionPoint(5);
    const v7 = [-1000000.0];
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        a9.g = a2;
FuzzerInjectionPoint(8);
        a9.g = a9;
FuzzerInjectionPoint(9);
        const v13 = new Int32Array();
FuzzerInjectionPoint(10);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(11);
            const v18 = { ...v13 };
FuzzerInjectionPoint(12);
            return Int32Array;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f14(Uint8Array, a11, Uint8Array);
FuzzerInjectionPoint(15);
        return { h: v7 };
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f8(f8);
FuzzerInjectionPoint(18);
    f8(v6);
FuzzerInjectionPoint(19);
    return a2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);