
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
Object.defineProperty(v1, "length", { configurable: true, value: "10" });
FuzzerInjectionPoint(3);
let v2 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(4);
v2.parameters = v1;
FuzzerInjectionPoint(5);
const v3 = v2.constructor;
FuzzerInjectionPoint(6);
try { new v3(v2); } catch (e) {}
FuzzerInjectionPoint(7);