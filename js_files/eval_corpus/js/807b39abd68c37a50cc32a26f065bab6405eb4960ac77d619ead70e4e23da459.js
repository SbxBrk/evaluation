
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    f1();
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f3(a4) {
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(C0, "minimumFractionDigits", { configurable: true, get: f1, set: f3 });
FuzzerInjectionPoint(11);
function f5() {
FuzzerInjectionPoint(12);
    ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString(C0, C0);
FuzzerInjectionPoint(13);
    return f3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
C0[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(16);
try { JSON.parse(C0); } catch (e) {}