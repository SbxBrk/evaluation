
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v0, 7, { configurable: true, enumerable: true, get: f1 });
FuzzerInjectionPoint(6);
try { v0.copyWithin(f1, v0); } catch (e) {}
FuzzerInjectionPoint(7);