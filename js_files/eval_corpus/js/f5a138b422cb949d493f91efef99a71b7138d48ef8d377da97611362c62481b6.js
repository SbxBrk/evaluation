
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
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