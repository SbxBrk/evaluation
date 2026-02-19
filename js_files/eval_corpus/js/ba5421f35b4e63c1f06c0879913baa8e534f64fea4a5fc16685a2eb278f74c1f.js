
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(4058, { maxByteLength: 4058 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v5);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    return Int16Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f8, Symbol.species, { enumerable: true, value: f7 });
FuzzerInjectionPoint(10);
const v15 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(11);
const v17 = new Int8Array(v15);
FuzzerInjectionPoint(12);
v17.constructor = f8;
FuzzerInjectionPoint(13);
v17.slice();
FuzzerInjectionPoint(14);