
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1) {
FuzzerInjectionPoint(2);
    yield* [-65536];
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = f0();
FuzzerInjectionPoint(6);
v4.next();
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
    v4.throw(v4);
FuzzerInjectionPoint(9);
} catch(e7) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);