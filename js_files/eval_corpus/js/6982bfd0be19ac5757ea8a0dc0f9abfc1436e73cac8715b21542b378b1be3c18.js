
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Symbol.toPrimitive;
FuzzerInjectionPoint(3);
    const v10 = {

        o(a7, a8) {
FuzzerInjectionPoint(5);
            a8 ^ a8;
FuzzerInjectionPoint(6);
            return f0;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    try { v10.o(v10, v5); } catch (e) {}
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = f0();
FuzzerInjectionPoint(13);
f0(v12, v12, f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();