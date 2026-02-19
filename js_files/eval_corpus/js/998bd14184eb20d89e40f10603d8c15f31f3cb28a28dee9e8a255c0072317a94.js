
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-12146,-1];
FuzzerInjectionPoint(2);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
    const v10 = a8 & a8;
FuzzerInjectionPoint(4);
    const v11 = a9 != a9;
FuzzerInjectionPoint(5);
    const v15 = {

        [a7](a13, a14) {
FuzzerInjectionPoint(7);
        },

        __proto__: v2,

        119: v10,

        [v11]: a7,

    };
FuzzerInjectionPoint(12);
    v15.includes();
FuzzerInjectionPoint(13);
    return v15;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6(BigInt64Array, 58, 85);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(18);
f6(v2, 58, f6);