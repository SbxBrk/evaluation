
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 0;
FuzzerInjectionPoint(3);
    while (v4 < 3) {
FuzzerInjectionPoint(4);
        v4++;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const t5 = Math.constructor;
FuzzerInjectionPoint(7);
    return t5("flags").includes();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(10);
const v14 = f0(v13, v13, f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v13, v14, v13);
FuzzerInjectionPoint(13);