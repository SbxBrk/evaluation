
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0;
FuzzerInjectionPoint(2);
while ((() => {
FuzzerInjectionPoint(3);
        const v3 = v1 != 30271;
FuzzerInjectionPoint(4);
        const v4 = {};
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    })()) {
FuzzerInjectionPoint(7);
    v1++;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
46616n ^ 46616n;
FuzzerInjectionPoint(10);
[...Int32Array] = "-2147483649";
FuzzerInjectionPoint(11);