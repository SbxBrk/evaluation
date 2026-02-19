
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    new SharedArrayBuffer(159, { maxByteLength: "4294967297" });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(5);
v10.find(f0);
FuzzerInjectionPoint(6);