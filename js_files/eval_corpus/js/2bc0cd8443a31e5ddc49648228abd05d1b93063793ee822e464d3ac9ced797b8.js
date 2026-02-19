
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    v0.copyWithin().pop();
FuzzerInjectionPoint(4);
    v0[1] = v0;
FuzzerInjectionPoint(5);
    v0.g = Uint8Array;
FuzzerInjectionPoint(6);
    return Uint8Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(Uint8Array, Uint8Array, f2());
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);