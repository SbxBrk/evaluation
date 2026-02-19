
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    with (Date) {
FuzzerInjectionPoint(3);
        function f7() {
FuzzerInjectionPoint(4);
            Array();
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f7();
FuzzerInjectionPoint(7);
        f7();
FuzzerInjectionPoint(8);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(9);
        f7();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f2, f2, BigUint64Array);
FuzzerInjectionPoint(13);