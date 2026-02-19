
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(2);
    const v6 = [34,v1,9,9,1787];
FuzzerInjectionPoint(3);
    const v8 = Reflect.apply(String.fromCodePoint, String, v6);
FuzzerInjectionPoint(4);
    try { JSON.rawJSON(v8); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);