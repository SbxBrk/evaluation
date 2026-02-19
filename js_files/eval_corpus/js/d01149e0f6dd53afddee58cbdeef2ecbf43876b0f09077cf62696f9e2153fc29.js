
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new SharedArrayBuffer(13, { maxByteLength: 1684272087 });
FuzzerInjectionPoint(2);
const v8 = new Uint16Array(v7);
FuzzerInjectionPoint(3);
function f9() {
FuzzerInjectionPoint(4);
    return Float64Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f10(a11) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v8, "constructor", { enumerable: true, get: f9, set: f10 });
FuzzerInjectionPoint(9);
v8.slice();
FuzzerInjectionPoint(10);