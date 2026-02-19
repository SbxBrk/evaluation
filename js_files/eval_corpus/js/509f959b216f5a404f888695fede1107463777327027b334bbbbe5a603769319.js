
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v8 = new SharedArrayBuffer(255, { maxByteLength: 255 });
FuzzerInjectionPoint(4);
    const v10 = new Float32Array(v8);
FuzzerInjectionPoint(5);
    return v10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f3, Symbol.species, { get: f11 });
FuzzerInjectionPoint(11);
v2.constructor = f3;
FuzzerInjectionPoint(12);
const v15 = new Uint8ClampedArray(16);
FuzzerInjectionPoint(13);
v15.__proto__ = v2;
FuzzerInjectionPoint(14);
v15.slice();
FuzzerInjectionPoint(15);