
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Math.expm1([-Infinity]);
FuzzerInjectionPoint(2);
let v3 = new WebAssembly.Global({ value: "i64", mutable: false }, -9n);
FuzzerInjectionPoint(3);
v3.value;
FuzzerInjectionPoint(4);