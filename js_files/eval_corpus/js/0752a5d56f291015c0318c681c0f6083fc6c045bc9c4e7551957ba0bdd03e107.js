
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65537];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0.unshift(4294967296);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1();
FuzzerInjectionPoint(6);
new Int8Array(1347059901);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);