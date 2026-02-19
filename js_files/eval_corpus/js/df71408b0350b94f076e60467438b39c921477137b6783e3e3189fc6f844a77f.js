
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int32Array(4);
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    a7.d = a7;
FuzzerInjectionPoint(4);
    a8 >> a8;
FuzzerInjectionPoint(5);
    a7?.constructor;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f5(4, f5);
FuzzerInjectionPoint(8);
f5(v4, v4);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(10);
f5(Set, BigInt64Array);
FuzzerInjectionPoint(11);