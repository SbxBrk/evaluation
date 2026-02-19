
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v1 = [406340282,-11,256];
FuzzerInjectionPoint(3);
    const v4 = {

        get f() {
FuzzerInjectionPoint(5);
            delete v1[2];
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v4.f;
FuzzerInjectionPoint(10);
}