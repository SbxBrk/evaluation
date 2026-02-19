
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return -9007199254740990;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v6, "valueOf", { value: f7 });
FuzzerInjectionPoint(7);
v6[27] = v6;
FuzzerInjectionPoint(8);
new Int16Array(v6);
FuzzerInjectionPoint(9);