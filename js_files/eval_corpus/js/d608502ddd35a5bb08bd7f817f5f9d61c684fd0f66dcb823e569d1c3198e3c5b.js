
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65537];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    v0.unshift(4294967296);
FuzzerInjectionPoint(5);
    return 4294967296;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
new Int8Array(1347059901);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);