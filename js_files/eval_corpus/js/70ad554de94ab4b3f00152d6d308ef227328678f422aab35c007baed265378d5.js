
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v4 = [34,v0];
FuzzerInjectionPoint(3);
    const v6 = Reflect.apply(String.fromCodePoint, String, v4);
FuzzerInjectionPoint(4);
    try { JSON.rawJSON(v6); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = [-1.0];
FuzzerInjectionPoint(7);
Array.fromAsync().then(v9, Array);
FuzzerInjectionPoint(8);