
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(4051);
FuzzerInjectionPoint(2);
const v4 = Float32Array.from(v2);
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    try { v2(); } catch (e) {}
FuzzerInjectionPoint(5);
    class C11 {

    }
FuzzerInjectionPoint(7);
    const v13 = Math.log10(Math);
FuzzerInjectionPoint(8);
    const v14 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(9);
    const v16 = [-1000000.0];
FuzzerInjectionPoint(10);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(11);
        a18.caller;
FuzzerInjectionPoint(12);
        a18.g = a18;
FuzzerInjectionPoint(13);
        const v22 = a20 & a20;
FuzzerInjectionPoint(14);
        v22 / v22;
FuzzerInjectionPoint(15);
        a20 >>> a20;
FuzzerInjectionPoint(16);
        ({ h: v16 }).isPrototypeOf(268435456);
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f17(f17, C11, v13);
FuzzerInjectionPoint(19);
    f17(v14, v16, -4);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v29 = f5(v4, Uint8Array, v2);
FuzzerInjectionPoint(22);
const v30 = f5(Float32Array, v2, f5);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(24);
f5(v29, v30, v30);