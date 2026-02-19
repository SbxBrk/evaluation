
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (4294967295).toExponential();
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(3);
const v6 = new t0();
FuzzerInjectionPoint(4);
class C8 {

    static n(a10, a11) {
FuzzerInjectionPoint(6);
        const v12 = a10.constructor;
FuzzerInjectionPoint(7);
        try { new v12(v1); } catch (e) {}
FuzzerInjectionPoint(8);
        a10[Symbol] = Date;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
C8.n(v6);