
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
let v1 = new WebAssembly.Global({ value: "f32", mutable: true }, -5.121199);
FuzzerInjectionPoint(3);
v1.value = v0;
FuzzerInjectionPoint(4);