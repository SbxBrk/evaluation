
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            const v7 = ("55855").repeat(a3);
FuzzerInjectionPoint(5);
            v7.slice(v7);
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Math.cos(-1073741824);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f0();
FuzzerInjectionPoint(12);
f0(f0, f0, v12);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v12, f0, f0);
FuzzerInjectionPoint(15);