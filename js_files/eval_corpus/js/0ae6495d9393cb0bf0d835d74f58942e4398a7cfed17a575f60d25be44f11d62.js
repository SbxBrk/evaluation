
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Int32Array(4, 101, 4);
FuzzerInjectionPoint(2);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
    a8?.constructor;
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v11 = f6(101, Uint8Array);
FuzzerInjectionPoint(7);
f6(4, f6);
FuzzerInjectionPoint(8);
f6(v5, Int16Array);
FuzzerInjectionPoint(9);
f6(v5, v5);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
f6(f6, v11, v11);
FuzzerInjectionPoint(12);