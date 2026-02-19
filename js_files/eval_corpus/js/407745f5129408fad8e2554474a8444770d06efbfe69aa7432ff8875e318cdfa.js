
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v1 = `
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            function f2(a3, a4) {
FuzzerInjectionPoint(5);
                return f2;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
        } catch(e5) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    `;
FuzzerInjectionPoint(10);
    eval(v1);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);