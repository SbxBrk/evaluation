
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-2147483648,127,8,20710,-9007199254740992,268435440,4294967297,1073741824,2038232776]).toLocaleString();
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