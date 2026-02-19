
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(3);
    return v5--;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f0();
FuzzerInjectionPoint(6);
f0(v7, v7, f0);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v7, f0, v7);
FuzzerInjectionPoint(9);