
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ({}).constructor;
FuzzerInjectionPoint(3);
    v5.freeze(a3);
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f0();
FuzzerInjectionPoint(7);
const v8 = f0(v7, f0, v7);
FuzzerInjectionPoint(8);
f0(v7, v8, v8).isExtensible(v7);
FuzzerInjectionPoint(9);