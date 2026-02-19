
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        Int8Array.microseconds = a4;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C2("9223372036854775807");
FuzzerInjectionPoint(8);
const t7 = constructor(constructor).Intl.DurationFormat;
FuzzerInjectionPoint(9);
const v15 = new t7();
FuzzerInjectionPoint(10);
v15.formatToParts(Int8Array);