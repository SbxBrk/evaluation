
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new WebAssembly.Memory({ initial: 1, maximum: 23763, address: 'i32' });
FuzzerInjectionPoint(2);
for (const v3 of "execution") {
FuzzerInjectionPoint(3);
    v1.grow(1);
FuzzerInjectionPoint(4);
    gc("async");
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);