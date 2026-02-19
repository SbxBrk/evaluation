
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (let v5 = 0; v5 < 50; v5++) {
FuzzerInjectionPoint(5);
    const v8 = [v5,v5,v5];
FuzzerInjectionPoint(6);
    const v10 = Reflect.apply(String.fromCodePoint, String, v8);
FuzzerInjectionPoint(7);
    try { JSON.parse(v10, F0); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);