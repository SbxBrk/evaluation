
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = WeakMap.toLocaleString(WeakMap, WeakMap);
FuzzerInjectionPoint(2);
class C2 {

    static {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            eval(v1);
FuzzerInjectionPoint(6);
        } catch(e6) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}