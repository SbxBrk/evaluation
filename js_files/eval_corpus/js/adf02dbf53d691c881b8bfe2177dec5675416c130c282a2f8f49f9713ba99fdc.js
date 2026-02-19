
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array, Uint8Array, Uint8Array);
FuzzerInjectionPoint(2);
const v4 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(3);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
    Array(16).concat(v4);
FuzzerInjectionPoint(5);
    v4.__proto__ = v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);