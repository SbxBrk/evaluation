
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(f1, Symbol.iterator, { value: v0 });
FuzzerInjectionPoint(6);
try { new Uint32Array(f1); } catch (e) {}
FuzzerInjectionPoint(7);