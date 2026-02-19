
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return -36254n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.valueOf = f2;
FuzzerInjectionPoint(6);
const v5 = constructor(128, constructor, v1, v1);
FuzzerInjectionPoint(7);
const v7 = v5.Intl.NumberFormat;
FuzzerInjectionPoint(8);
v7(v7, v7, -36254n, v1, v5).formatRangeToParts(v1, 128);
FuzzerInjectionPoint(9);