
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = `
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                function f3(a4, a5) {
FuzzerInjectionPoint(6);
                    return a5;
FuzzerInjectionPoint(7);
                }
FuzzerInjectionPoint(8);
            } catch(e6) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        `;
FuzzerInjectionPoint(11);
        eval(v2);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);