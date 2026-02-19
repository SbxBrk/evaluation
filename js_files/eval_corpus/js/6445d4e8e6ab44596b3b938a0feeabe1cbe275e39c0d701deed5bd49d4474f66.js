
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new WebAssembly.Tag({parameters: ["f32", "i32"]});
FuzzerInjectionPoint(2);
v1.valueOf = 4294967297;
FuzzerInjectionPoint(3);
new BigInt64Array(268435439);
FuzzerInjectionPoint(4);