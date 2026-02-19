
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function f2(a3) {
FuzzerInjectionPoint(4);
            const v4 = {};
FuzzerInjectionPoint(5);
            v4.getPrototypeOf = f2;
FuzzerInjectionPoint(6);
            const v6 = new Proxy(this, v4);
FuzzerInjectionPoint(7);
            return v6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        this.valueOf = f2;
FuzzerInjectionPoint(10);
        const v7 = this.valueOf(this);
FuzzerInjectionPoint(11);
        v7.bind(C0, v7, v7, f2, C0);
FuzzerInjectionPoint(12);
    }

}