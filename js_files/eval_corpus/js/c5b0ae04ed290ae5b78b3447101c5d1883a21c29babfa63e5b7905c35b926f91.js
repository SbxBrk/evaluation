
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
            ({}).constructor.is();
FuzzerInjectionPoint(5);
            return f2;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f2(v1, v1, f0);
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);