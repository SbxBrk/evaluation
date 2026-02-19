
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new Uint8Array(255);
FuzzerInjectionPoint(2);
var b = 160;
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    --b;
FuzzerInjectionPoint(5);
    v6[b] = -1900691789;
FuzzerInjectionPoint(6);
    Date.prototype &= 14;
FuzzerInjectionPoint(7);
} catch(e9) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);