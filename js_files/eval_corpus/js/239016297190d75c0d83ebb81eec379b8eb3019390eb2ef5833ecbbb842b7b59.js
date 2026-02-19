
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    eval();
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        function f4() {
FuzzerInjectionPoint(5);
            return v3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f5(a6, a7) {
FuzzerInjectionPoint(8);
            return eval;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return eval;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0.apply();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);