
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = a5.link();
FuzzerInjectionPoint(3);
    return { ...v6 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
JSON.parse(JSON.stringify(f2(f2, 122, "name")));
FuzzerInjectionPoint(6);