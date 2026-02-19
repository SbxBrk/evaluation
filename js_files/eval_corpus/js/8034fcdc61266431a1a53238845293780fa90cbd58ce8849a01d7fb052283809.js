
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
    return 4058;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f8, Symbol.species, { enumerable: true, value: f7 });
FuzzerInjectionPoint(10);
const v13 = new Int8Array(1205);
FuzzerInjectionPoint(11);
v13.constructor = f8;
FuzzerInjectionPoint(12);
v13.slice();
FuzzerInjectionPoint(13);