
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.WebAssembly.Exception;
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
Object.defineProperty(v3, "c", { configurable: true, value: v2 });
FuzzerInjectionPoint(4);
const v4 = v3.c;
FuzzerInjectionPoint(5);
try { new v4(); } catch (e) {}
FuzzerInjectionPoint(6);