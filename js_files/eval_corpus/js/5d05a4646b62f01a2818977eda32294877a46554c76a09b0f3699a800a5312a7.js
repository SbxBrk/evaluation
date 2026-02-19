
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(257, { maxByteLength: 795 });
FuzzerInjectionPoint(2);
const v6 = new Int8Array(v5);
FuzzerInjectionPoint(3);
const v11 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(4);
const v13 = new Float64Array(v11);
FuzzerInjectionPoint(5);
function f14(a15) {
FuzzerInjectionPoint(6);
    return 3634287153;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v13, "valueOf", { writable: true, configurable: true, value: f14 });
FuzzerInjectionPoint(9);
v13[31] = v13;
FuzzerInjectionPoint(10);
v6.set(v13);
FuzzerInjectionPoint(11);