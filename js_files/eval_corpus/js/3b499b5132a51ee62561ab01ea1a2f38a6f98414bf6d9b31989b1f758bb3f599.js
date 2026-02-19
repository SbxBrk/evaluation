
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 35;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);
const v4 = String.fromCodePoint(v0);
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    eval(v4);
FuzzerInjectionPoint(7);
} catch(e7) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);