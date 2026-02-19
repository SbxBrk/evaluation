
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(2);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
    Array(16).concat(v2);
FuzzerInjectionPoint(4);
    v2.__proto__ = v3.__proto__;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);