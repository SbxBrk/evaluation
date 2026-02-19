
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = Uint16Array.length + -2042371626;
FuzzerInjectionPoint(3);
    return v7 + v7;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(f2, Uint16Array, -2042371626);
FuzzerInjectionPoint(6);
const v10 = f2();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2(f2, -2042371626, v10);
FuzzerInjectionPoint(9);