
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (let v6 = 0; v6 < 100; v6++) {
FuzzerInjectionPoint(5);
    const v9 = [v6,v6,13];
FuzzerInjectionPoint(6);
    const v11 = Reflect.apply(String.fromCodePoint, String, v9);
FuzzerInjectionPoint(7);
    try { JSON.parse(v11, F1); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);