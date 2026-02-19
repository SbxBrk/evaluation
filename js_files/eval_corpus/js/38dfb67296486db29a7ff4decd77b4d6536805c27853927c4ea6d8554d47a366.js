
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v13 = new ArrayBuffer(a11, this);
FuzzerInjectionPoint(7);
    const v15 = new DataView(v13);
FuzzerInjectionPoint(8);
    return v15;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v16 = new F6(F6, F6, F6, F6);
FuzzerInjectionPoint(11);
v16.d = v16;
FuzzerInjectionPoint(12);