
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Date();
FuzzerInjectionPoint(3);
    v5.setFullYear(a3, a2, a3);
FuzzerInjectionPoint(4);
    v5.setFullYear(16, a3);
FuzzerInjectionPoint(5);
    v5.setMilliseconds();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(8);
v11.find(f1);
FuzzerInjectionPoint(9);