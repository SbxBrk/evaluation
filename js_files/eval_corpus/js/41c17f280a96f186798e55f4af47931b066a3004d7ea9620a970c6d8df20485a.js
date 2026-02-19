
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    await a4;
FuzzerInjectionPoint(3);
    return Uint16Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f1.call(Uint16Array, f1, f1);
FuzzerInjectionPoint(6);
v7.next(v7);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);