
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

        static {
FuzzerInjectionPoint(4);
            super.e >>= -1962929355;
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    const t6 = C1.__proto__;
FuzzerInjectionPoint(8);
    t6.e = 9;
FuzzerInjectionPoint(9);
    return 9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C6 extends f0 {

}
FuzzerInjectionPoint(13);
new C6();
FuzzerInjectionPoint(14);
new C6();