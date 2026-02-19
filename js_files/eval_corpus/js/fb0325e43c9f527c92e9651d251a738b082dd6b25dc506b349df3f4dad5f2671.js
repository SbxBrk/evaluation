
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = [-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308];
FuzzerInjectionPoint(5);
    v2[0] = v2;
FuzzerInjectionPoint(6);
    return v2.toLocaleString(f1, C0);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
C0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(9);
try { JSON.parse(C0); } catch (e) {}