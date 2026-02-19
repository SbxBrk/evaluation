
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function f2(a3) {
FuzzerInjectionPoint(4);
            const v6 = new Proxy(this, {});
FuzzerInjectionPoint(5);
            return v6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        this.valueOf = f2;
FuzzerInjectionPoint(8);
        this.valueOf(C0).bind();
FuzzerInjectionPoint(9);
    }

}