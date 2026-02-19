
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = undefined ?? undefined;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Float64Array.toString = f3;
FuzzerInjectionPoint(6);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    const v8 = Float64Array.toString;
FuzzerInjectionPoint(8);
    v8.apply(v1);
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f4();
FuzzerInjectionPoint(12);
f4(f3, v1, v10);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(14);
f4(v10, v10, f3);
FuzzerInjectionPoint(15);