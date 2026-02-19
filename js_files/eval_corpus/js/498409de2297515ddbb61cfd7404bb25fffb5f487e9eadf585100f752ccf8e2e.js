
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    ({ a: Int8Array }).a;
FuzzerInjectionPoint(3);
    return Int8Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f1();
FuzzerInjectionPoint(6);
const v8 = f1(f1, v7, v7);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(Int8Array, v8, v8);
FuzzerInjectionPoint(9);