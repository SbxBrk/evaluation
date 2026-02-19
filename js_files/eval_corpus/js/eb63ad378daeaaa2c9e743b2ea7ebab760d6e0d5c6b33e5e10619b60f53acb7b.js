
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = `
FuzzerInjectionPoint(3);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
            return a2;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    `;
FuzzerInjectionPoint(7);
    parseInt(v5);
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, v11, v11);
FuzzerInjectionPoint(14);