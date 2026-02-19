
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(5);
FuzzerInjectionPoint(2);
eval.toString = eval;
FuzzerInjectionPoint(3);
const v6 = `source${268435439}isExtensible${eval}number${1000n}string${v2}b`;
FuzzerInjectionPoint(4);
try {
FuzzerInjectionPoint(5);
    eval(v6);
FuzzerInjectionPoint(6);
} catch(e8) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);