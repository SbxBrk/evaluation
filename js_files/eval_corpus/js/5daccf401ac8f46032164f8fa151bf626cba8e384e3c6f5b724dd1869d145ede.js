
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(-7, -7, constructor, -7, -7).Intl.DurationFormat;
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    return -7;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v4, "hours", { enumerable: true, get: f5 });
FuzzerInjectionPoint(6);
const v6 = new v4();
FuzzerInjectionPoint(7);
v6.format(v4);
FuzzerInjectionPoint(8);