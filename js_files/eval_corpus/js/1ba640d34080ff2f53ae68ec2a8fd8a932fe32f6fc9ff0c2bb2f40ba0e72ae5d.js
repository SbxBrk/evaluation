
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 50; v1++) {
FuzzerInjectionPoint(2);
    const v4 = new Proxy(Int32Array, {});
FuzzerInjectionPoint(3);
    ({ 1420: Int32Array, __proto__: v4 }).valueOf();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);