
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = async (a1, a2, a3) => {
FuzzerInjectionPoint(2);
    try { undefined.filter(); } catch (e) {}
FuzzerInjectionPoint(3);
    return Symbol;
FuzzerInjectionPoint(4);
    await Proxy;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
};
FuzzerInjectionPoint(7);
for (let v9 = 0; v9 < 100; v9++) {
FuzzerInjectionPoint(8);
    v0(v9, v9, v0);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);