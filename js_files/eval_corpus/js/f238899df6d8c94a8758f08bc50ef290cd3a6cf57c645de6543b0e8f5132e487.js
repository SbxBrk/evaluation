
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v1 = new WebAssembly.Global({ value: "f32", mutable: true }, 2.220446e-16);
FuzzerInjectionPoint(4);
v1.value >>= C0;