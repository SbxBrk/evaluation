
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
        function f11(a12) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        Object.defineProperty(a8, "g", { configurable: true, enumerable: true, set: f11 });
FuzzerInjectionPoint(7);
        a8.g = a3;
FuzzerInjectionPoint(8);
        const v14 = new Int32Array();
FuzzerInjectionPoint(9);
        function f15(a16, a17, a18) {
FuzzerInjectionPoint(10);
            Object.defineProperty(a18, "d", { value: -1e-15 });
FuzzerInjectionPoint(11);
            a17 ?? a17;
FuzzerInjectionPoint(12);
            a18.d = a18;
FuzzerInjectionPoint(13);
            Object.defineProperty({ ...v14 }, "h", { writable: true, enumerable: true, value: a17 });
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f15(Uint8Array, a10, Uint8Array);
FuzzerInjectionPoint(16);
        return {};
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v23 = f7(f7);
FuzzerInjectionPoint(19);
    v23.h = v23;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v24 = f2(f2, f2, f2);
FuzzerInjectionPoint(22);
const v25 = f2(-1e-15, Uint8Array, v24);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(24);
f2(v24, v25, -1e-15);
FuzzerInjectionPoint(25);