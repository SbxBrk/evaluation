
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = yield 816583.1565113601;
FuzzerInjectionPoint(3);
    yield* "2147483649";
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f2("2147483649", "2147483649", 816583.1565113601);
FuzzerInjectionPoint(7);
v7.toArray("2147483649", v7, v7, 816583.1565113601);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(v7, f2, v7);
FuzzerInjectionPoint(10);