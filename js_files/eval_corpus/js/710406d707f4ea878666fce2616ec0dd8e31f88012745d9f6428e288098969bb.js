
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 2147483648n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
async function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    return a9.constructor;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f6();
FuzzerInjectionPoint(8);
v11.then(undefined, f2);
FuzzerInjectionPoint(9);
f6(v11, 2147483648n, 0.0);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(11);
f6(v11, 2147483648n, 0.0);
FuzzerInjectionPoint(12);