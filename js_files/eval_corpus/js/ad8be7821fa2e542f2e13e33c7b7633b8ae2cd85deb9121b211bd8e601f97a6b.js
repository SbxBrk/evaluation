
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v1 = `
FuzzerInjectionPoint(3);
        const v2 = %WasmArray();
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    eval(v1);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);