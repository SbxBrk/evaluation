
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    %OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(3);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(4);
        Math.ceil(v1 && 10);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    const v9 = { get: f0 };
FuzzerInjectionPoint(10);
    const t9 = v9.get;
FuzzerInjectionPoint(11);
    return t9(f0, f0, v9);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6(f6, f0);
FuzzerInjectionPoint(14);
f6(f6, f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);