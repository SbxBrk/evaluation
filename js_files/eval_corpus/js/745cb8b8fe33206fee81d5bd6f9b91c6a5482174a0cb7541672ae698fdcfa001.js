
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10; i4 < i5; i4++, i5--) {
FuzzerInjectionPoint(3);
        function f13(a14) {
FuzzerInjectionPoint(4);
            return a14;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);