
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v5);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return 1024;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    const v11 = new Uint32Array(3127);
FuzzerInjectionPoint(8);
    return v11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f7, Symbol.species, { writable: true, configurable: true, value: f8 });
FuzzerInjectionPoint(11);
v6.constructor = f7;
FuzzerInjectionPoint(12);
v6.slice();
FuzzerInjectionPoint(13);