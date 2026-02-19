
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3) {
FuzzerInjectionPoint(5);
    gc(a3);
FuzzerInjectionPoint(6);
    const v7 = Array(a2);
FuzzerInjectionPoint(7);
    v7[Symbol] = f0;
FuzzerInjectionPoint(8);
    const v9 = { __proto__: v7 };
FuzzerInjectionPoint(9);
    return Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f1();
FuzzerInjectionPoint(12);
f1(v10, v10);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(f0, f1);
FuzzerInjectionPoint(15);