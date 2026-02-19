
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
    const v10 = { __proto__: Array };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.seal(Array);
FuzzerInjectionPoint(5);
Object.freeze(Array);
FuzzerInjectionPoint(6);