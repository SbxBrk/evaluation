
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = "b";
FuzzerInjectionPoint(2);
t0[0] = "b";
FuzzerInjectionPoint(3);
Uint16Array[158] = Uint16Array;
FuzzerInjectionPoint(4);
let v9 = 9;
FuzzerInjectionPoint(5);
function f11() {
FuzzerInjectionPoint(6);
    const v13 = new Float32Array(Float64Array);
FuzzerInjectionPoint(7);
    v13[1];
FuzzerInjectionPoint(8);
    v9 = -9007199254740991;
FuzzerInjectionPoint(9);
    v13[1];
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f11();
FuzzerInjectionPoint(12);
f11();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(14);
f11();
FuzzerInjectionPoint(15);