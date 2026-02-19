
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        return BigInt64Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (; 10;) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return 10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);