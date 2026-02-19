
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(255);
FuzzerInjectionPoint(2);
let v3 = 512;
FuzzerInjectionPoint(3);
const v5 = new Uint8Array(v3, v3);
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    const v9 = v2[16];
FuzzerInjectionPoint(6);
    ({"buffer":a7,"byteLength":a8,"length":v3,...a7} = v5);
FuzzerInjectionPoint(7);
    return v9 % v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6(Int8Array, Uint8Array);
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);