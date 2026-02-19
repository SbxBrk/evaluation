
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new String(f0);
FuzzerInjectionPoint(5);
const v4 = String.fromCodePoint(65536);
FuzzerInjectionPoint(6);
const v7 = Array(17601);
FuzzerInjectionPoint(7);
v7[11863] = v3;
FuzzerInjectionPoint(8);
v7[8697] = v4;
FuzzerInjectionPoint(9);
JSON.stringify(v7);
FuzzerInjectionPoint(10);