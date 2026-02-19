
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v7 = yield 709578524n;
FuzzerInjectionPoint(3);
    await 254n;
FuzzerInjectionPoint(4);
    yield v7;
FuzzerInjectionPoint(5);
    return 2145327995;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);