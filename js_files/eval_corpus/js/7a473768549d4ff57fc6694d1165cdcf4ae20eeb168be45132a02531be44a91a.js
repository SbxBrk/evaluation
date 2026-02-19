
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new WebAssembly.Global({ value: "f32", mutable: true }, -5.121199);
FuzzerInjectionPoint(2);
v1.value = 1.1084271477652368e+308;
FuzzerInjectionPoint(3);