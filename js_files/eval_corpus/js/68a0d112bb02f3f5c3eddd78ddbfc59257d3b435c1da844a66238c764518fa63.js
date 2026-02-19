
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a2(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v7 = [];
FuzzerInjectionPoint(4);
    const v8 = Math.max;
FuzzerInjectionPoint(5);
    function f9() {
FuzzerInjectionPoint(6);
        const v11 = new ArrayBuffer();
FuzzerInjectionPoint(7);
        const v13 = new DataView(v11);
FuzzerInjectionPoint(8);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(9);
            return f14;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v18 = v13.getInt8();
FuzzerInjectionPoint(12);
        function f19() {
FuzzerInjectionPoint(13);
            return v18;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f14();
FuzzerInjectionPoint(16);
        return v7;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    v8.toString = f9;
FuzzerInjectionPoint(19);
    try { v8.toString(a2, Reflect, a2, v8); } catch (e) {}
FuzzerInjectionPoint(20);
    return Reflect.apply(v8, Math, v7);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v23 = f0(f0, f0);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0(v23, f0, f0);
FuzzerInjectionPoint(25);