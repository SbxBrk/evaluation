
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = [-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308];
FuzzerInjectionPoint(6);
    v3[0] = v0;
FuzzerInjectionPoint(7);
    return v3.toLocaleString();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(10);
try { JSON.parse(C1, f2); } catch (e) {}