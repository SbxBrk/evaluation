
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(7);
FuzzerInjectionPoint(2);
v2[2] = v2;
FuzzerInjectionPoint(3);
const v5 = new Int8Array(127, 127);
FuzzerInjectionPoint(4);
const v9 = new ArrayBuffer(127, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(5);
const v10 = new Int8Array(v9);
FuzzerInjectionPoint(6);
function f11() {
FuzzerInjectionPoint(7);
    return v10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f11, Symbol.species, { enumerable: true, value: f11 });
FuzzerInjectionPoint(10);
v5.constructor = f11;
FuzzerInjectionPoint(11);
v5.slice(7, 7).set(v2);
FuzzerInjectionPoint(12);