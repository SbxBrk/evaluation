
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    let v7;
FuzzerInjectionPoint(4);
    try { v7 = v2(); } catch (e) {}
FuzzerInjectionPoint(5);
    Math.log10();
FuzzerInjectionPoint(6);
    const v10 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(7);
    v10.g = -6.196191854463993e+307;
FuzzerInjectionPoint(8);
    const v11 = [-1000000.0];
FuzzerInjectionPoint(9);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
        a13.g = a14;
FuzzerInjectionPoint(11);
        a13.g = v7;
FuzzerInjectionPoint(12);
        a13.g = a13;
FuzzerInjectionPoint(13);
        const v17 = new Int32Array();
FuzzerInjectionPoint(14);
        function f18(a19, a20, a21) {
FuzzerInjectionPoint(15);
            const v22 = { ...v17 };
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f18();
FuzzerInjectionPoint(18);
        const v24 = { h: v11 };
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f12.g = a4;
FuzzerInjectionPoint(21);
    f12.g = -6.196191854463993e+307;
FuzzerInjectionPoint(22);
    f12(f12);
FuzzerInjectionPoint(23);
    f12(v10);
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v28 = f3(Uint8Array, f3(Uint8Array, Uint8Array, f3), -6.196191854463993e+307);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(27);
f3(v28, f3, v2);
FuzzerInjectionPoint(28);