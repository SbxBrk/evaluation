
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
        function f4() {
FuzzerInjectionPoint(4);
            return f4;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    `;
FuzzerInjectionPoint(7);
    return eval(v3);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = f0();
FuzzerInjectionPoint(10);
f0(v7, v7);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);