
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(234);
FuzzerInjectionPoint(2);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
    v2.length = v3;
FuzzerInjectionPoint(4);
    Reflect.preventExtensions(v2);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);