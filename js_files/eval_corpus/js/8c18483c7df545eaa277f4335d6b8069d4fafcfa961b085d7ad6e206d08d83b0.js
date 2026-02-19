
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    const v10 = {

        [a4](a8, a9) {
FuzzerInjectionPoint(6);
        },

        g: C0,

    };
FuzzerInjectionPoint(9);
    const v11 = v10[85];
FuzzerInjectionPoint(10);
    try { v10.g(); } catch (e) {}
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f3(85);
FuzzerInjectionPoint(14);
f3(BigInt64Array);
FuzzerInjectionPoint(15);
f3(C0, v13, f3);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(BigInt64Array, 85, BigInt64Array);