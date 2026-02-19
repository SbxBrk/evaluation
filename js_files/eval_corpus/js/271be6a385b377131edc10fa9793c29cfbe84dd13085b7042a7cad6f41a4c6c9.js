
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 887817.6743419173;
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    const v7 = Math.sign(v5);
FuzzerInjectionPoint(5);
    return { e: v7 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v9, f0, f0);
FuzzerInjectionPoint(11);