
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(2);
    yield* a12;
FuzzerInjectionPoint(3);
    return a12;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v14 = f9();
FuzzerInjectionPoint(6);
try { v14.toArray("symbol", 3, Uint32Array, 3, 228); } catch (e) {}
FuzzerInjectionPoint(7);