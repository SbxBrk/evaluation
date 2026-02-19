
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v4 = f0 << 4294967295;
FuzzerInjectionPoint(3);
    return Math.floor(v4++);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f0(f0);
FuzzerInjectionPoint(6);
f0(f0);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v7);
FuzzerInjectionPoint(9);