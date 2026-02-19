
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    a3[a3] **= 1024;
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Uint8ClampedArray.toString = f2;
FuzzerInjectionPoint(6);
Float32Array[2] = Uint8ClampedArray;
FuzzerInjectionPoint(7);
try { new Float32Array(Float32Array); } catch (e) {}
FuzzerInjectionPoint(8);