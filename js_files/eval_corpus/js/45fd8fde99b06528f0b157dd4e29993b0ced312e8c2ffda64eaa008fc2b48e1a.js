
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Symbol.toPrimitive;
FuzzerInjectionPoint(3);
    const v3 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(4);
    const v13 = {

        m(a5, a6, a7) {
FuzzerInjectionPoint(6);
            function f8() {
FuzzerInjectionPoint(7);
                return f8;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            f8.arguments = f8;
FuzzerInjectionPoint(10);
            function f9(a10) {
FuzzerInjectionPoint(11);
                return v2;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f9.caller;
FuzzerInjectionPoint(14);
            Object.defineProperty(v2, "g", { enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(15);
            v3();
FuzzerInjectionPoint(16);
            return f0;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    try { v13.m(); } catch (e) {}
FuzzerInjectionPoint(20);
    try { v13.m(); } catch (e) {}
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f0());
FuzzerInjectionPoint(25);
f0();