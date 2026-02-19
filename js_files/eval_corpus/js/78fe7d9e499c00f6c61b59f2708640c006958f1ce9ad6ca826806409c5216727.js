
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = {} in BigInt64Array;
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
        ++v3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const t5 = {};
FuzzerInjectionPoint(7);
    t5.g = v3;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);