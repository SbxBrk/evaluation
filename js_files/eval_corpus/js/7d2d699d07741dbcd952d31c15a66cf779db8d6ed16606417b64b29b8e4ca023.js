
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(6);
FuzzerInjectionPoint(2);
async function* f3(a4, a5) {
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f3.constructor;
FuzzerInjectionPoint(6);
try { v6.apply(v2, v2); } catch (e) {}
FuzzerInjectionPoint(7);