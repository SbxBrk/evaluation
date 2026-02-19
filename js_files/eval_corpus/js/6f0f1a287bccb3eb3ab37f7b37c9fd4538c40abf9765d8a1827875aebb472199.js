
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
let v9 = 0;
FuzzerInjectionPoint(4);
v9 != (v9 - v9++);
FuzzerInjectionPoint(5);