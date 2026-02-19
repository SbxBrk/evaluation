
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Uint8ClampedArray;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    a7[Symbol.dispose] = f1;
FuzzerInjectionPoint(6);
    a7.valueOf();
FuzzerInjectionPoint(7);
    a7[Symbol.dispose];
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f4(f4, f4, "flags");
FuzzerInjectionPoint(11);
v13(-218615.45387168822, -218615.45387168822, Uint8ClampedArray);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4("flags", f4, v13);
FuzzerInjectionPoint(14);