
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v3 = Math.log2(v1);
FuzzerInjectionPoint(4);
        function f4(a5, a6) {
FuzzerInjectionPoint(5);
            const v7 = { g: v1 };
FuzzerInjectionPoint(6);
            return v3;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f8() {
FuzzerInjectionPoint(9);
            return f8;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f8);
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