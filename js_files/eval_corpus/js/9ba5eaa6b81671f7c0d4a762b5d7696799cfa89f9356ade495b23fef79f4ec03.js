
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);
FuzzerInjectionPoint(2);
v1.valueOf = gc;
FuzzerInjectionPoint(3);
v1.value = v1;
FuzzerInjectionPoint(4);