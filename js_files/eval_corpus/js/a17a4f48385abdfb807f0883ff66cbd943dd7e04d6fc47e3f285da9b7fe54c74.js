
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(473, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(2);
const v6 = new Int8Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(f7, Symbol.species, { enumerable: true, value: f7 });
FuzzerInjectionPoint(7);
v6.constructor = f7;
FuzzerInjectionPoint(8);
v6.slice();
FuzzerInjectionPoint(9);