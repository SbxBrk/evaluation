
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Float32Array];
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v7 = ({}).constructor;
FuzzerInjectionPoint(4);
    try { v7.defineProperty(a4, 9, Float32Array); } catch (e) {}
FuzzerInjectionPoint(5);
    return v7.freeze(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3(v2);
FuzzerInjectionPoint(9);