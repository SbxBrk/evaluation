
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(255, { maxByteLength: 255 });
FuzzerInjectionPoint(4);
    const v11 = new Float32Array(v9);
FuzzerInjectionPoint(5);
    return v11;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f12() {
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f4, Symbol.species, { get: f12 });
FuzzerInjectionPoint(11);
v3.constructor = f4;
FuzzerInjectionPoint(12);
const v15 = new Uint8Array(16);
FuzzerInjectionPoint(13);
v15.__proto__ = v3;
FuzzerInjectionPoint(14);
v15.slice();
FuzzerInjectionPoint(15);