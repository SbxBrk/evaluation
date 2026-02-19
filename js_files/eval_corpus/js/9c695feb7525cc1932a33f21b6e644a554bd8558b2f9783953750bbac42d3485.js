
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10;

    (() => {
FuzzerInjectionPoint(3);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
            v4.__proto__;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return i2 < i3;
FuzzerInjectionPoint(7);
    })();

    i2++) {
FuzzerInjectionPoint(9);
}