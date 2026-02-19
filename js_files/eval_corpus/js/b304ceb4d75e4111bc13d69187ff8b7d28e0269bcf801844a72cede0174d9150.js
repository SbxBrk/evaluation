
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000000.0,-5.0,41.90161202889408];
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new Float32Array(v6);
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f11().set(v0);
FuzzerInjectionPoint(12);
Object.defineProperty(f11, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(13);
Object.defineProperty(v10, "constructor", { enumerable: true, value: f11 });
FuzzerInjectionPoint(14);
v10.slice();
FuzzerInjectionPoint(15);