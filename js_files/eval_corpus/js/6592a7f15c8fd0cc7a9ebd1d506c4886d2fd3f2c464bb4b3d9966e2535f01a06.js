
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = await a1;
FuzzerInjectionPoint(3);
    try { v4(); } catch (e) {}
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = new Int16Array(64);
FuzzerInjectionPoint(7);
v8.reduce(f0);
FuzzerInjectionPoint(8);