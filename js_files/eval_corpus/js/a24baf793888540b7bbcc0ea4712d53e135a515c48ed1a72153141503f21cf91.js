
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v6 = {

        valueOf() {
FuzzerInjectionPoint(4);
            const v4 = String.fromCodePoint(v0, 13);
FuzzerInjectionPoint(5);
            try { v4.search(v4); } catch (e) {}
FuzzerInjectionPoint(6);
            return v4;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v6.valueOf(v0, v6, v0);
FuzzerInjectionPoint(10);
}