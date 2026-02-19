
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v1 = 3;
FuzzerInjectionPoint(4);
const v4 = new Int8Array(v1);
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    ({"buffer":v1,"byteLength":C0,"length":Float32Array,} = v4);
FuzzerInjectionPoint(7);
    return a6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
const v10 = f5();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
f5(v10, Int8Array, C0);