
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v3 = Math.fround(v1);
FuzzerInjectionPoint(4);
        v3 - v3;
FuzzerInjectionPoint(5);
        function f5(a6, a7) {
FuzzerInjectionPoint(6);
            return { g: v1 };
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f9() {
FuzzerInjectionPoint(9);
            return Math;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(12);
        Math.round(Math);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);