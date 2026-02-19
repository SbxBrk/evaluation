
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return v1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    JSON.parse(JSON.stringify({ [f2]: 5 }));
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);