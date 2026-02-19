
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v8 = a2 + 257;
FuzzerInjectionPoint(3);
    +Infinity;
FuzzerInjectionPoint(4);
    Math.atan(10);
FuzzerInjectionPoint(5);
    -v8;
FuzzerInjectionPoint(6);
    return Uint8ClampedArray;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1());
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);