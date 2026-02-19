
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 268435441 };
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(64, v3);
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(4);
class C8 {

}
FuzzerInjectionPoint(6);
function f9(a10, a11) {
FuzzerInjectionPoint(7);
    return Int16Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C8.constructor = f9;
FuzzerInjectionPoint(10);
const t9 = C8.constructor;
FuzzerInjectionPoint(11);
const t10 = t9(Int16Array, 64, v3);
FuzzerInjectionPoint(12);
new t10(v7);