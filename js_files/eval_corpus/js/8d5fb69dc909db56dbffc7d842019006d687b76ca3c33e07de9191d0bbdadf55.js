
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4096;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = new Int8Array(v0);
FuzzerInjectionPoint(4);
for (const v4 in v3) {
FuzzerInjectionPoint(5);
    const v5 = [v4,v4];
FuzzerInjectionPoint(6);
    [v0,v4];
FuzzerInjectionPoint(7);
    [v5];
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);