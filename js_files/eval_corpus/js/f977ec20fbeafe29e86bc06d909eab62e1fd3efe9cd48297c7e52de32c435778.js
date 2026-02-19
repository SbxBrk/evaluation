
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new ArrayBuffer();
FuzzerInjectionPoint(4);
    const v9 = new DataView(v7);
FuzzerInjectionPoint(5);
    return v9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new F0();
FuzzerInjectionPoint(8);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(9);
v10.d = v10;
FuzzerInjectionPoint(10);