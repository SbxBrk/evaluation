
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v8 = {

        valueOf() {
FuzzerInjectionPoint(4);
            const v4 = String.fromCodePoint(v0, 33784);
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
                JSON.parse(v4);
FuzzerInjectionPoint(7);
            } catch(e7) {
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return String;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v8.valueOf();
FuzzerInjectionPoint(13);
}