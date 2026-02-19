
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);
FuzzerInjectionPoint(2);
v3.fill();
FuzzerInjectionPoint(3);
({}).constructor.preventExtensions(v3).splice(Uint16Array);
FuzzerInjectionPoint(4);
for (let i11 = 0, i12 = 10; i12; i12--) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);