
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [26916];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
Object.defineProperty(C2, "months", { enumerable: true, value: 4294967295 });
FuzzerInjectionPoint(5);
C2.weeks = v1;
FuzzerInjectionPoint(6);
const v5 = constructor().Intl;
FuzzerInjectionPoint(7);
const v6 = v5.DurationFormat;
FuzzerInjectionPoint(8);
const v7 = new v6(v5, constructor, constructor, C2, v6);
FuzzerInjectionPoint(9);
v7.formatToParts(C2);