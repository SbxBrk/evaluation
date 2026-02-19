
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    static {
FuzzerInjectionPoint(3);
        let v6;
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
        const t0 = 1000;
FuzzerInjectionPoint(6);
        v6 = t0(1000, this, -2147483648, 1000, -9223372036854775807);
FuzzerInjectionPoint(7);
        } catch (e) {}
FuzzerInjectionPoint(8);
        const v7 = ("message").match(v6);
FuzzerInjectionPoint(9);
        this.g = v7;
FuzzerInjectionPoint(10);
        try { v7(v6, this, this); } catch (e) {}
FuzzerInjectionPoint(11);
    }

}