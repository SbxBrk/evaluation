
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(15);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    const v9 = ({}).constructor;
FuzzerInjectionPoint(4);
    let v10;
FuzzerInjectionPoint(5);
    try { v10 = v9.freeze(v2); } catch (e) {}
FuzzerInjectionPoint(6);
    return v10;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);