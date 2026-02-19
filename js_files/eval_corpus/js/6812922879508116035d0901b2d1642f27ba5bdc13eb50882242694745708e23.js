
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v4 = new Float64Array(7);
FuzzerInjectionPoint(4);
for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
    v6++;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v13 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(8);
const v15 = new Int8Array(v13);
FuzzerInjectionPoint(9);
v15.set(v4);