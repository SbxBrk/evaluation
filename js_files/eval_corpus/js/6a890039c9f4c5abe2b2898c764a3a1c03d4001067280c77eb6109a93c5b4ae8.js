
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    gc({});
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v9 = new Uint8Array(255);
FuzzerInjectionPoint(5);
v9.find(f2);
FuzzerInjectionPoint(6);