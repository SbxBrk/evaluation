
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new ArrayBuffer(9);
FuzzerInjectionPoint(2);
for (let v4 = 0; v4 < 10; v4++) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        new DataView(v2, v4, v4);
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);