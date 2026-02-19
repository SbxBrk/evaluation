
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(127);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
    const v10 = new Int16Array(v9);
FuzzerInjectionPoint(5);
    return v10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f4, Symbol.species, { enumerable: true, value: f4 });
FuzzerInjectionPoint(8);
v3.constructor = f4;
FuzzerInjectionPoint(9);
v3.slice();
FuzzerInjectionPoint(10);