
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = Array();
FuzzerInjectionPoint(3);
    v4[103] = -0.0;
FuzzerInjectionPoint(4);
    const v6 = v4[7];
FuzzerInjectionPoint(5);
    (v6 ?? Uint8ClampedArray).toString;
FuzzerInjectionPoint(6);
    v6 ?? v6;
FuzzerInjectionPoint(7);
    return Uint8ClampedArray;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const t8 = f1();
FuzzerInjectionPoint(11);
t8.toString = f1;
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);