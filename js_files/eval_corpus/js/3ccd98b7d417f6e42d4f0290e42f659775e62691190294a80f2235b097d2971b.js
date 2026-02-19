
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return ("stringify").anchor();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
const v6 = new BigInt64Array(1073741824);
FuzzerInjectionPoint(6);
v6.sort();
FuzzerInjectionPoint(7);
f0[4] &= v3;
FuzzerInjectionPoint(8);