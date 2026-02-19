
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    v0.__proto__ = v1.__proto__;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Float64Array.from(v0);
FuzzerInjectionPoint(6);