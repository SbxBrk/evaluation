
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
function f4(a5) {
FuzzerInjectionPoint(7);
    return -1000.0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v3.valueOf = f4;
FuzzerInjectionPoint(10);
v3[4] = v3;
FuzzerInjectionPoint(11);
v3[1] = v3;
FuzzerInjectionPoint(12);
v3.toSorted();
FuzzerInjectionPoint(13);