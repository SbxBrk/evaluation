
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(2246);
FuzzerInjectionPoint(2);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (const v3 of v2) {
FuzzerInjectionPoint(5);
    const v4 = [5.0,-1.3665175526696902e+307];
FuzzerInjectionPoint(6);
    new Uint32Array(v4, 2246, 2246);
FuzzerInjectionPoint(7);
    new Int8Array(v4);
FuzzerInjectionPoint(8);
    typeof v3 === "object";
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);