
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
while ((() => {
FuzzerInjectionPoint(3);
        const v2 = v0 < 30271;
FuzzerInjectionPoint(4);
        const v4 = {

            valueOf() {
FuzzerInjectionPoint(6);
                return v2;
FuzzerInjectionPoint(7);
            },

        };
FuzzerInjectionPoint(9);
        return v2;
FuzzerInjectionPoint(10);
    })()) {
FuzzerInjectionPoint(11);
    v0++;
FuzzerInjectionPoint(12);
}