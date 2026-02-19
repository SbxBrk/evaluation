
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 2147483648;
FuzzerInjectionPoint(3);
    v5--;
FuzzerInjectionPoint(4);
    Math.pow(v5, Infinity);
FuzzerInjectionPoint(5);
    return Infinity;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0, f0, f0);
FuzzerInjectionPoint(8);
const v10 = f0();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v10, v10, f0);
FuzzerInjectionPoint(11);