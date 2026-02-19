
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array(Int32Array, Int32Array, Int32Array);
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    v1[8] &= ([536870912,4])[3];
FuzzerInjectionPoint(4);
    return Math.tan(Array(64));
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(f2());
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);