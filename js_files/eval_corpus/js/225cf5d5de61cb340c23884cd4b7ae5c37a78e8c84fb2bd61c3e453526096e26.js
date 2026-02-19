
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v5 = {

        valueOf() {
FuzzerInjectionPoint(4);
            let v4;
FuzzerInjectionPoint(5);
            try { v4 = ("oK").localeCompare("reduceRight", "reduceRight"); } catch (e) {}
FuzzerInjectionPoint(6);
            return v4;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v5.valueOf();
FuzzerInjectionPoint(10);
}