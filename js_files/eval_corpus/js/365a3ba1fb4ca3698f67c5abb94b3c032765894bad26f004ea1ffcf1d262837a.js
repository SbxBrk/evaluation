
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(Float32Array);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return Float32Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v2, "constructor", { enumerable: true, get: f3, set: f4 });
FuzzerInjectionPoint(9);
v2.slice();
FuzzerInjectionPoint(10);