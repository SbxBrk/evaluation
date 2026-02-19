
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(2);
    const v6 = {

        valueOf() {
FuzzerInjectionPoint(4);
            const v4 = String.fromCodePoint(v1, "65537");
FuzzerInjectionPoint(5);
            let v5;
FuzzerInjectionPoint(6);
            try { v5 = v4.search(v4); } catch (e) {}
FuzzerInjectionPoint(7);
            return v5;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v6.valueOf();
FuzzerInjectionPoint(11);
}