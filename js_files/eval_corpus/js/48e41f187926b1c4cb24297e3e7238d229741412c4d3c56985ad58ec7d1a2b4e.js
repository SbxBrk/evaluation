
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(127);
FuzzerInjectionPoint(2);
v3[103] = v3;
FuzzerInjectionPoint(3);
const v7 = new ArrayBuffer(127, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(4);
const v8 = new Int8Array(v7);
FuzzerInjectionPoint(5);
function f9() {
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(f9, Symbol.species, { enumerable: true, value: f9 });
FuzzerInjectionPoint(9);
v3.constructor = f9;
FuzzerInjectionPoint(10);
v3.slice();
FuzzerInjectionPoint(11);