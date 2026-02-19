
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 1684272087 };
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(4008, v4);
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return Uint8ClampedArray;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f9(a10) {
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v7, "constructor", { enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(11);
v7.slice();
FuzzerInjectionPoint(12);