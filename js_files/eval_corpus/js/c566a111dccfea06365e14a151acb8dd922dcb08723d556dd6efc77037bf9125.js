
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0; i2 < 129; i2++) {
FuzzerInjectionPoint(2);
    let v8 = new WebAssembly.Memory({ initial: 2, address: 'i32' });
FuzzerInjectionPoint(3);
    [];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);