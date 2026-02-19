
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Date();
FuzzerInjectionPoint(3);
    v5.setFullYear(256, a3);
FuzzerInjectionPoint(4);
    return v5.setMilliseconds();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(7);
v10.find(f1);
FuzzerInjectionPoint(8);