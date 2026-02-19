
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    this.indexOf(536870887);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7.toString = f8;
FuzzerInjectionPoint(7);
v7[3] = v7;
FuzzerInjectionPoint(8);