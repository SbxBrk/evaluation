
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = {};
FuzzerInjectionPoint(2);
const v3 = new Int32Array(v0);
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    ({"byteLength":v0,"c":a5,"length":Uint16Array,} = v3);
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(v0, v0, v3);
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);