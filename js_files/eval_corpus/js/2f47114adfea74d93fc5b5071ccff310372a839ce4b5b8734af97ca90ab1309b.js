
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(3, { maxByteLength: 3400 });
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    const v9 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
    v9.constructor = Int32Array;
FuzzerInjectionPoint(5);
    return v9.slice();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(constructor, "constructor", { configurable: true, enumerable: true, value: f6 });
FuzzerInjectionPoint(8);
const t7 = constructor.constructor;
FuzzerInjectionPoint(9);
t7();
FuzzerInjectionPoint(10);