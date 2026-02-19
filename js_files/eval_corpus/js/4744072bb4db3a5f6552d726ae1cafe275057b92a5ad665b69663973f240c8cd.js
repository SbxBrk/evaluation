
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
const v5 = String.fromCodePoint(65536);
FuzzerInjectionPoint(6);
const v8 = Array(17601);
FuzzerInjectionPoint(7);
v8[14146] = v2;
FuzzerInjectionPoint(8);
v8[8697] = v5;
FuzzerInjectionPoint(9);
JSON.stringify(v8);
FuzzerInjectionPoint(10);