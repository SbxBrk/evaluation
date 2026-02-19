
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    return ("p").substr(Uint16Array.length + -2042371626);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v10 = f2();
FuzzerInjectionPoint(5);
f2(v10, v10, Uint16Array);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);