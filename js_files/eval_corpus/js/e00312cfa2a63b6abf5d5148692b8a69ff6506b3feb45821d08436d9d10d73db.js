
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v2 of "execution") {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
("setUTCDate").normalize();
FuzzerInjectionPoint(5);
let v9 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(6);