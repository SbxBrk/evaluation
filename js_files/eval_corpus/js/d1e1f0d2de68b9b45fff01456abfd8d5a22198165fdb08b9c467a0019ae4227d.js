
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Int32Array(9, 9, 9);
FuzzerInjectionPoint(2);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
    const v10 = a8?.constructor;
FuzzerInjectionPoint(4);
    try { v10(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v15 = {

        [Set](a13, a14) {
FuzzerInjectionPoint(7);
        },

        f: a8,

        [4]: a9,

        __proto__: BigInt64Array,

        d: a9,

        ...v5,

    };
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6(4, f6, 9);
FuzzerInjectionPoint(16);
f6(v5, v5);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(18);
f6(Set, BigInt64Array, Set);