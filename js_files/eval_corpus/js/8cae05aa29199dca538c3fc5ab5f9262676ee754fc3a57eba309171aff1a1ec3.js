
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(2);
v4.milliseconds = 256;
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    return 256;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v4, "hours", { enumerable: true, get: f5 });
FuzzerInjectionPoint(7);
const v6 = new v4();
FuzzerInjectionPoint(8);
v6.format(v4);
FuzzerInjectionPoint(9);