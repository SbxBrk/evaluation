
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.AggregateError;
FuzzerInjectionPoint(2);
Object.defineProperty(v2, "cause", { writable: true, value: 5 });
FuzzerInjectionPoint(3);
const v3 = {};
FuzzerInjectionPoint(4);
v3.get = v2;
FuzzerInjectionPoint(5);
const v5 = new Proxy(v2, v3);
FuzzerInjectionPoint(6);
try { new v5(); } catch (e) {}
FuzzerInjectionPoint(7);