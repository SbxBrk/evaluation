
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        let v4 = 3.0;
FuzzerInjectionPoint(4);
        --v4;
FuzzerInjectionPoint(5);
        Math.abs(v4);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f0(f0(f0, f0), f0);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v8, v8);
FuzzerInjectionPoint(12);