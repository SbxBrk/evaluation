
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i1 = 0; i1 < 129; i1++) {
FuzzerInjectionPoint(2);
    let v7 = new WebAssembly.Memory({ initial: 2, address: 'i32' });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);