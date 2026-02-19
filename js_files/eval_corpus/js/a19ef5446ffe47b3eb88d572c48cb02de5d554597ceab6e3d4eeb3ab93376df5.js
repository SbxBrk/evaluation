
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = ~-12220;
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v6 = f5.toString();
FuzzerInjectionPoint(7);
    v6.constructor.fromCodePoint(v4).localeCompare();
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new Promise(f1);
FuzzerInjectionPoint(11);