
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v3 = Math.ceil(v1);
FuzzerInjectionPoint(4);
        v3 - v3;
FuzzerInjectionPoint(5);
        function f5(a6, a7) {
FuzzerInjectionPoint(6);
            const v8 = { g: v1 };
FuzzerInjectionPoint(7);
            return v3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        function f9() {
FuzzerInjectionPoint(10);
            return Math;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(13);
        Math.round(Math);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);