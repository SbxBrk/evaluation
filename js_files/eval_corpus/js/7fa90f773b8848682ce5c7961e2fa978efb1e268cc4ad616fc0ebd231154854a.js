
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
v0.length = 3698;
FuzzerInjectionPoint(3);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
    Object.defineProperty(v0, 2889142382, { writable: true, enumerable: true, value: "p" });
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);