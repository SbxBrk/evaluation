
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
try { this.AggregateError(5, v1); } catch (e) {}
FuzzerInjectionPoint(3);