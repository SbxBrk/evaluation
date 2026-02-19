
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    const v7 = new Int8Array(255);
FuzzerInjectionPoint(4);
    v4[v7[32]];
FuzzerInjectionPoint(5);
    return a1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f0();
FuzzerInjectionPoint(8);
const v11 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v10, v11, f0);
FuzzerInjectionPoint(11);