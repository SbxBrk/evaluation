
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(237);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v6 = new SharedArrayBuffer(1622);
FuzzerInjectionPoint(4);
    const v8 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f3, Symbol.species, { configurable: true, value: f3 });
FuzzerInjectionPoint(8);
v2.constructor = f3;
FuzzerInjectionPoint(9);
v2.slice();
FuzzerInjectionPoint(10);