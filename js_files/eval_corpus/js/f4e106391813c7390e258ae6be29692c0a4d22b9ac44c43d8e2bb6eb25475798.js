
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    a4.toString = Array;
FuzzerInjectionPoint(3);
    return a4.toString();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3(Uint8Array);
FuzzerInjectionPoint(6);
f3(f3);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
f3(1024);
FuzzerInjectionPoint(9);