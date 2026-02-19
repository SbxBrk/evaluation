
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = arguments;
FuzzerInjectionPoint(3);
    v5[268435456] = v5;
FuzzerInjectionPoint(4);
    ({"b":v5,"callee":v5,"length":v5,...v5} = v5);
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2.apply();
FuzzerInjectionPoint(8);
f2(9007199254740990, -1, -1);
FuzzerInjectionPoint(9);