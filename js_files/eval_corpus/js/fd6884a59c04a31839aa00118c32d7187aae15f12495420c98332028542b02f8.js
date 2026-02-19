
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
            return a4;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return BigInt64Array;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    for (; 10;) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);