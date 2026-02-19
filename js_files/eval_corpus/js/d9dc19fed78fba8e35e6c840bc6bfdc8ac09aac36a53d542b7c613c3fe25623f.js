
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(5);
FuzzerInjectionPoint(2);
eval.toString = eval;
FuzzerInjectionPoint(3);
const v7 = `source${268435439}isExtensible${eval}number${1000n}string${v3}b${1.7122579831778822e+307}51620`;
FuzzerInjectionPoint(4);
try {
FuzzerInjectionPoint(5);
    eval(v7);
FuzzerInjectionPoint(6);
} catch(e9) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);