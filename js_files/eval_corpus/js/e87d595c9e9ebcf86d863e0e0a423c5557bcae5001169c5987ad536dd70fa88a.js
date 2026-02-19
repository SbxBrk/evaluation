
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 10;
FuzzerInjectionPoint(2);
for ((() => {
FuzzerInjectionPoint(3);
        const v3 = String.fromCodePoint(65536);
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            eval(v3);
FuzzerInjectionPoint(6);
        } catch(e7) {
FuzzerInjectionPoint(7);
            Date.parse(e7.stack);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    })();

    v0--;

    ) {
FuzzerInjectionPoint(12);
}