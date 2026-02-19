
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ["object",("f")[2]];
FuzzerInjectionPoint(2);
const v4 = /abc?/musg;
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    const v8 = a7.constructor;
FuzzerInjectionPoint(5);
    try { v8(v3, v3); } catch (e) {}
FuzzerInjectionPoint(6);
    return "f";
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(v4, f5);
FuzzerInjectionPoint(9);