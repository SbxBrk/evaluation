
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = arguments;
FuzzerInjectionPoint(3);
    Object.defineProperty(v3, 268435456, { value: v3 });
FuzzerInjectionPoint(4);
    ({"b":v3,"callee":v3,"length":v3,...v3} = v3);
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0.apply();
FuzzerInjectionPoint(8);