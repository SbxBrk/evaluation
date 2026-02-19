
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
    v0++;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new Float32Array(v0);
FuzzerInjectionPoint(6);
v3[1] = v3;
FuzzerInjectionPoint(7);
v3[0] = v3;
FuzzerInjectionPoint(8);
v3.toSorted();
FuzzerInjectionPoint(9);