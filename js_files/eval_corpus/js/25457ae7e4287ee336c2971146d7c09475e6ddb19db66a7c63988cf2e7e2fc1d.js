
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = { ...v1, __proto__: a4 };
FuzzerInjectionPoint(4);
    let v6;
FuzzerInjectionPoint(5);
    try { v6 = v5.undefined(f2, v5); } catch (e) {}
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2(10, v1), v1);
FuzzerInjectionPoint(9);