
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0;
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
        let v2 = v1++;
FuzzerInjectionPoint(5);
        v2 ^= v2;
FuzzerInjectionPoint(6);
        v1 <<= v1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v1;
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