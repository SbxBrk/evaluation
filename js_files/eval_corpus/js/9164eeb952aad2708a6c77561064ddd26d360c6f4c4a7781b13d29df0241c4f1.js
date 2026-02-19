
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = yield undefined;
FuzzerInjectionPoint(3);
    try { a4.call(); } catch (e) {}
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f1();
FuzzerInjectionPoint(7);
v8.next();
FuzzerInjectionPoint(8);
v8.next();
FuzzerInjectionPoint(9);