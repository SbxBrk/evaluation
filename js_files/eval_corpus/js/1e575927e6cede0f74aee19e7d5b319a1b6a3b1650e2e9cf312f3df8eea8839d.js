
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
delete Int8Array.length;
FuzzerInjectionPoint(2);
const v4 = {};
FuzzerInjectionPoint(3);
const v5 = {};
FuzzerInjectionPoint(4);
const v8 = new Uint32Array(3127);
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
[BigInt64Array,f10,...BigInt64Array] = f10();
FuzzerInjectionPoint(9);