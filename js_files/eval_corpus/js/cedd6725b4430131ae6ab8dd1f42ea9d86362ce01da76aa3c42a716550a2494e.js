
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    let v0 = 2147483649;
FuzzerInjectionPoint(3);
    const v3 = new Int16Array(2891);
FuzzerInjectionPoint(4);
    for (const v4 in v3) {
FuzzerInjectionPoint(5);
        v0++;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);