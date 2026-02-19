
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = new WebAssembly.Global({ value: "i64", mutable: false }, -9n);
FuzzerInjectionPoint(2);