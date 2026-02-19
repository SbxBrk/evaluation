
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    toString(a3, a4, a5) {
FuzzerInjectionPoint(3);
        return 128;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v6 = new C1();
FuzzerInjectionPoint(7);
v6.weeks = v6;
FuzzerInjectionPoint(8);
const t7 = constructor(v6, v6, constructor, v6).Intl.DurationFormat;
FuzzerInjectionPoint(9);
const v11 = new t7();
FuzzerInjectionPoint(10);
v11.formatToParts(v6);