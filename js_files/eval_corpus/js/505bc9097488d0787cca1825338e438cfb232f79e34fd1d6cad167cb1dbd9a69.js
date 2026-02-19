
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = ({}).constructor;
FuzzerInjectionPoint(3);
    v4.create(BigInt64Array);
FuzzerInjectionPoint(4);
    return v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0);
FuzzerInjectionPoint(7);
gc();
FuzzerInjectionPoint(8);
f0(gc);
FuzzerInjectionPoint(9);