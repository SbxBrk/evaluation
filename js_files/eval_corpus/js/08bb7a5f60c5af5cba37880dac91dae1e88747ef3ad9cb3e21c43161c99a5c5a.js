
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString(C0, C0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
try { JSON.parse(C0, f1); } catch (e) {}