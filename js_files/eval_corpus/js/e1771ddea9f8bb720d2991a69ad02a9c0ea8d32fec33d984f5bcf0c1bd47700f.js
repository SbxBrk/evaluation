
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return 83;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f3(a4) {
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(C1, "minimumFractionDigits", { configurable: true, get: f2, set: f3 });
FuzzerInjectionPoint(10);
function f5() {
FuzzerInjectionPoint(11);
    return ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString(C1, C1);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
C1[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(14);
try { JSON.parse(C1); } catch (e) {}