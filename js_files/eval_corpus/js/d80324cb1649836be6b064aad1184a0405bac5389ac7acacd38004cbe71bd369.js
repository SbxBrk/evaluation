
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = `-131369377${a4}13634`;
FuzzerInjectionPoint(3);
    const v8 = v6.toLocaleUpperCase.constructor;
FuzzerInjectionPoint(4);
    v8(v6);
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f2("number", "__proto__"); } catch (e) {}
FuzzerInjectionPoint(8);