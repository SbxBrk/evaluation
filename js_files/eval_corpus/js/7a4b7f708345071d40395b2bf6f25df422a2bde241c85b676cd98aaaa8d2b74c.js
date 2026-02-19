
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static {
FuzzerInjectionPoint(3);
        try { this.apply(Int8Array, this); } catch (e) {}
FuzzerInjectionPoint(4);
        let v6;
FuzzerInjectionPoint(5);
        try { v6 = this(); } catch (e) {}
FuzzerInjectionPoint(6);
        const v7 = v6?.constructor;
FuzzerInjectionPoint(7);
        try { v7(); } catch (e) {}
FuzzerInjectionPoint(8);
        let v10;
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
        const t0 = "a";
FuzzerInjectionPoint(11);
        v10 = t0(false, -2.0, -2.0, "a");
FuzzerInjectionPoint(12);
        } catch (e) {}
FuzzerInjectionPoint(13);
        v10 ?? v10;
FuzzerInjectionPoint(14);
        v10 ?? v10;
FuzzerInjectionPoint(15);
        const v13 = v10 ?? v10;
FuzzerInjectionPoint(16);
        v13 ?? v13;
FuzzerInjectionPoint(17);
        v13 ?? v13;
FuzzerInjectionPoint(18);
    }

}