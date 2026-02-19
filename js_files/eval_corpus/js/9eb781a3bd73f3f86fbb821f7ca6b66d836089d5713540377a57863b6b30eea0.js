
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = new WebAssembly.Global({ value: "i32", mutable: true }, -1148561120);
FuzzerInjectionPoint(2);
v0.value = v0;
FuzzerInjectionPoint(3);