
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        const v8 = String.fromCodePoint(65536);
FuzzerInjectionPoint(6);
        const v11 = Array(17601);
FuzzerInjectionPoint(7);
        v11[8697] = v8;
FuzzerInjectionPoint(8);
        JSON.stringify(v11);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);