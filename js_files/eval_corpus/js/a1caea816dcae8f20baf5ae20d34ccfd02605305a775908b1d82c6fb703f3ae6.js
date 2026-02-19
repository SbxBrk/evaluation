
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(50);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return v2.includes(a5);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new Uint8Array(Int32Array);
FuzzerInjectionPoint(6);
v8.find(f3);
FuzzerInjectionPoint(7);