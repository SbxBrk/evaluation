
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(11);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return 11;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    const v12 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(7);
    const v13 = new Uint8ClampedArray(v12);
FuzzerInjectionPoint(8);
    return v13;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f4, Symbol.species, { enumerable: true, value: f5 });
FuzzerInjectionPoint(11);
v2.constructor = f4;
FuzzerInjectionPoint(12);
v2.slice();
FuzzerInjectionPoint(13);