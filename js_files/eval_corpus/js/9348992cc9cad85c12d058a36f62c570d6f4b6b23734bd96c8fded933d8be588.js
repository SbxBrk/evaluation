
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Uint16Array, 0, { configurable: true, enumerable: true, get: F0 });
FuzzerInjectionPoint(5);
const v8 = new SharedArrayBuffer(2164, { maxByteLength: 2164 });
FuzzerInjectionPoint(6);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(7);
try { v9.set(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(8);