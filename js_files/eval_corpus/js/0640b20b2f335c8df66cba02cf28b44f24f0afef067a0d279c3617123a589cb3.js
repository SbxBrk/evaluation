
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const t1 = "jR";
FuzzerInjectionPoint(3);
    t1[a2] -= a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = new Uint8Array(255);
FuzzerInjectionPoint(6);
v6.find(f1);
FuzzerInjectionPoint(7);