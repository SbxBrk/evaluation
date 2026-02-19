
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(2);
const v11 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v12 = new Uint8Array(v11);
FuzzerInjectionPoint(4);
function f13() {
FuzzerInjectionPoint(5);
    return v12;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v14 = new Uint32Array(v4);
FuzzerInjectionPoint(8);
function f15() {
FuzzerInjectionPoint(9);
    return 268435441;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f15, Symbol.species, { enumerable: true, value: f13 });
FuzzerInjectionPoint(12);
Object.defineProperty(v14, "constructor", { enumerable: true, value: f15 });
FuzzerInjectionPoint(13);
v14.slice();
FuzzerInjectionPoint(14);