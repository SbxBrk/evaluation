
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v4 = new SharedArrayBuffer(C0, { maxByteLength: 2487047277 });
FuzzerInjectionPoint(4);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(5);
for (const v7 in v6) {
FuzzerInjectionPoint(6);
}