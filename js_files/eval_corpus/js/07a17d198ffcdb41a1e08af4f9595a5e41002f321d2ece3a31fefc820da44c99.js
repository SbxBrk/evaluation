
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array.fromAsync();
FuzzerInjectionPoint(2);
const v3 = v2.then(Uint8Array, Array);
FuzzerInjectionPoint(3);
const v4 = /4\x60?/sgi;
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    function f7(a8, a9) {
FuzzerInjectionPoint(6);
        function f10(a11, a12) {
FuzzerInjectionPoint(7);
            function f14() {
FuzzerInjectionPoint(8);
                for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(9);
                    try { undefined.m(); } catch (e) {}
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                return f7;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f14();
FuzzerInjectionPoint(14);
            f14();
FuzzerInjectionPoint(15);
            return a12;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v18 = f10(a6, a6);
FuzzerInjectionPoint(18);
        new Float64Array(8, Float64Array, v4);
FuzzerInjectionPoint(19);
        f10(f7);
FuzzerInjectionPoint(20);
        return f10(v18, Uint8Array);
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f7();
FuzzerInjectionPoint(23);
    return v2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f5(Uint8Array);
FuzzerInjectionPoint(26);
f5();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(28);
f5(v3);
FuzzerInjectionPoint(29);