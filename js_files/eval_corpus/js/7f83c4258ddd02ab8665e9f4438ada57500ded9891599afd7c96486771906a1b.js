
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array);
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    let v6;
FuzzerInjectionPoint(4);
    try { v6 = v1(); } catch (e) {}
FuzzerInjectionPoint(5);
    Math.log10();
FuzzerInjectionPoint(6);
    const v9 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(7);
    const v10 = [-1000000.0];
FuzzerInjectionPoint(8);
    Array.fromAsync([-1.0]);
FuzzerInjectionPoint(9);
    Math.log2([536870912,4] >> 45324);
FuzzerInjectionPoint(10);
    function f18(a19, a20, a21) {
FuzzerInjectionPoint(11);
        a19.g = v6;
FuzzerInjectionPoint(12);
        a19.g = a19;
FuzzerInjectionPoint(13);
        const v23 = new Int32Array();
FuzzerInjectionPoint(14);
        function f24(a25, a26, a27) {
FuzzerInjectionPoint(15);
            const v28 = { ...v23 };
FuzzerInjectionPoint(16);
            return Array;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f24();
FuzzerInjectionPoint(19);
        const v30 = { h: v10 };
FuzzerInjectionPoint(20);
        return a20;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f31() {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    function f32(a33) {
FuzzerInjectionPoint(25);
        return v1;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    Object.defineProperty(f18, "g", { get: f31, set: f32 });
FuzzerInjectionPoint(28);
    f18(f18);
FuzzerInjectionPoint(29);
    f18(v9);
FuzzerInjectionPoint(30);
    return a4;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f2();
FuzzerInjectionPoint(33);
f2();
FuzzerInjectionPoint(34);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(35);
f2();
FuzzerInjectionPoint(36);