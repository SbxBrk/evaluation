
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 25; v1++) {
FuzzerInjectionPoint(2);
    Array["p" + v1] = v1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = ({}).constructor;
FuzzerInjectionPoint(5);
v5.seal(Array);
FuzzerInjectionPoint(6);
v5.seal(Array);
FuzzerInjectionPoint(7);