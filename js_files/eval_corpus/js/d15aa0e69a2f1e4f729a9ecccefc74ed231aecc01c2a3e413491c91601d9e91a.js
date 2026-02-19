
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(16, { maxByteLength: 164 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return 9007199254740992;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v7, "valueOf", { writable: true, enumerable: true, value: f8 });
FuzzerInjectionPoint(7);
v7[0] = v7;
FuzzerInjectionPoint(8);
new Int8Array(v7);
FuzzerInjectionPoint(9);