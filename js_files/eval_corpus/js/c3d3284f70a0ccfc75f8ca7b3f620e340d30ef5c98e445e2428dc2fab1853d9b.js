
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(10);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return Float32Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v3, "constructor", { enumerable: true, get: f4, set: f5 });
FuzzerInjectionPoint(9);
v3.slice();
FuzzerInjectionPoint(10);