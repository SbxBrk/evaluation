
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Uint32Array,Uint32Array];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = ({}).constructor;
FuzzerInjectionPoint(4);
    v6.create(v6, a3);
FuzzerInjectionPoint(5);
    v6.freeze(v1);
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2(v1);
FuzzerInjectionPoint(10);