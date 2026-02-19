
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array, Uint8Array, Uint8Array);
FuzzerInjectionPoint(2);
let v2 = -10;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    ({"buffer":a4,"byteLength":v2,"length":Array,...Uint8Array} = v1);
FuzzerInjectionPoint(5);
    return Uint8Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v2, v2);
FuzzerInjectionPoint(11);