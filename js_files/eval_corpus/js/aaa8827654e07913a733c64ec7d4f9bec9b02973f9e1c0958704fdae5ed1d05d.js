
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(8);
FuzzerInjectionPoint(2);
const v9 = new ArrayBuffer(9, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
const v10 = new Int8Array(v9);
FuzzerInjectionPoint(4);
function f11() {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Int8Array, Symbol.species, { enumerable: true, value: f11 });
FuzzerInjectionPoint(8);
v10.slice(Float64Array, 7);
FuzzerInjectionPoint(9);