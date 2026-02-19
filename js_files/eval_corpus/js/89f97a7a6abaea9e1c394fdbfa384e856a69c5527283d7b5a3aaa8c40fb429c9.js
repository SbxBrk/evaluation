
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 25; v2++) {
FuzzerInjectionPoint(3);
    v1["p" + v2] = v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Reflect.preventExtensions(v1);
FuzzerInjectionPoint(6);
const v6 = { ...v1 };
FuzzerInjectionPoint(7);