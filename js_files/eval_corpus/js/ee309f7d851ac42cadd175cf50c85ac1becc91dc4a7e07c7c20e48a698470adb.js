
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
Object.defineProperty(v0, 2889142382, { writable: true, enumerable: true, value: "p" });
FuzzerInjectionPoint(3);
const v3 = new Uint8Array("p", Uint8Array, "p");
FuzzerInjectionPoint(4);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
    Array(v5).concat(v0);
FuzzerInjectionPoint(6);
    v0.__proto__ = v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);