
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-60928.52710378624,-337517.5463796803];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v0, 136, { configurable: true, enumerable: true, get: f1, set: f1 });
FuzzerInjectionPoint(6);
const v4 = new Uint16Array(v0);
FuzzerInjectionPoint(7);
v4.toSorted();
FuzzerInjectionPoint(8);