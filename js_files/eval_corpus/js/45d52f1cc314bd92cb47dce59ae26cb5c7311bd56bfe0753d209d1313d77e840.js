
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(473, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
const v8 = new Int8Array(v6);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return f9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = Symbol.species;
FuzzerInjectionPoint(8);
for (let i14 = 0, i15 = 10; i15; i15--) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f9, v11, { enumerable: true, value: v1 });
FuzzerInjectionPoint(11);
v8.constructor = f9;
FuzzerInjectionPoint(12);
v8.slice(v1, 473);
FuzzerInjectionPoint(13);