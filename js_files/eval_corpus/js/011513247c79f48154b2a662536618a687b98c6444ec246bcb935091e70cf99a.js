
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(WeakMap, "length", { configurable: true, value: "345065740" });
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
try { C3.apply(Map, WeakMap); } catch (e) {}