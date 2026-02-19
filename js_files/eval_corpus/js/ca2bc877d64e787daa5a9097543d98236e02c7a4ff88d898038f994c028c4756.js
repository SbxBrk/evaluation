
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Array {

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        Int8Array.microseconds = a5;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C3("9223372036854775807");
FuzzerInjectionPoint(8);
Int8Array.nanoseconds = 17003;
FuzzerInjectionPoint(9);
const t8 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(10);
const v16 = new t8();
FuzzerInjectionPoint(11);
v16.formatToParts(Int8Array);