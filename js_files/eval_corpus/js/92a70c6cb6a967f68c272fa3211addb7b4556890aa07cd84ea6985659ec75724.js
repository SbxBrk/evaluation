
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        function* f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(4);
            yield* Int8Array;
FuzzerInjectionPoint(5);
            return f0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f7(f7, f7, f7, f7.apply(f4, f4));
FuzzerInjectionPoint(8);
        return a1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f4();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);