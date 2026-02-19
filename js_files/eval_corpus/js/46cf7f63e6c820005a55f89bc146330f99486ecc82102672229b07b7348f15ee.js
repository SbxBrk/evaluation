
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = 0;
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
        v3++;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return Array(v3);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0, f0());
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0, f0);
FuzzerInjectionPoint(11);