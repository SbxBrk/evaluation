
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v10 = WeakMap.toLocaleString();
FuzzerInjectionPoint(4);
class C11 {

    #m(a13) {
FuzzerInjectionPoint(6);
    }

    static {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            eval(v10);
FuzzerInjectionPoint(10);
        } catch(e17) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }

}