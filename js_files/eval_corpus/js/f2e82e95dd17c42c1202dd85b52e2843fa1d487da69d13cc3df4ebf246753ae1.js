
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    \`4294967295\`;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
function* f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = constructor.constructor;
FuzzerInjectionPoint(6);
    try { v8(a5, v0, a3); } catch (e) {}
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f2();
FuzzerInjectionPoint(10);
v10.toArray(v10, v0);
FuzzerInjectionPoint(11);