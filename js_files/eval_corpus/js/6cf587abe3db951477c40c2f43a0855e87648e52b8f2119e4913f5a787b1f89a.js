
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f8(a9, a10) {
FuzzerInjectionPoint(2);
    let v11 = arguments;
FuzzerInjectionPoint(3);
    ({"b":v11,"callee":v11,"length":v11,...v11} = v11);
FuzzerInjectionPoint(4);
    return 127;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f8(9007199254740990, -1, -1, f8, 9007199254740990);
FuzzerInjectionPoint(7);