
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(10, { maxByteLength: 1684272087 });
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(v6);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return Int32Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9(a10) {
FuzzerInjectionPoint(7);
    return 1684272087;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v7, "constructor", { enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(10);
v7.slice();
FuzzerInjectionPoint(11);