
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let f = -146.7273171781029;
FuzzerInjectionPoint(3);
    return 28 % f;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v9 = f0(f0, f0, f0());
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
f0(v9, v9, f0);
FuzzerInjectionPoint(8);