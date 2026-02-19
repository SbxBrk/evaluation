
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        function f3() {
FuzzerInjectionPoint(5);
            typeof v1.e;
FuzzerInjectionPoint(6);
            return f3;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f3();
FuzzerInjectionPoint(9);
        %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);