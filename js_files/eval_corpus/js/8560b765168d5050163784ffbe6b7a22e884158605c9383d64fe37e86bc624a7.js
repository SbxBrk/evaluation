
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v3 = new Uint8Array();
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = v3(); } catch (e) {}
FuzzerInjectionPoint(6);
    Math.log10();
FuzzerInjectionPoint(7);
    const v11 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(8);
    const v12 = [-1000000.0];
FuzzerInjectionPoint(9);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(10);
        a14.g = v8;
FuzzerInjectionPoint(11);
        a14.g = a14;
FuzzerInjectionPoint(12);
        const v18 = new Int32Array();
FuzzerInjectionPoint(13);
        function f19(a20, a21, a22) {
FuzzerInjectionPoint(14);
            const v23 = { ...v18 };
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f19();
FuzzerInjectionPoint(17);
        const v25 = { h: v12 };
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f13(f13);
FuzzerInjectionPoint(20);
    f13(v11);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f4();
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);