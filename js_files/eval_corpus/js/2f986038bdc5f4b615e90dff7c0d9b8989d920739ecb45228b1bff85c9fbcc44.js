
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(6);
FuzzerInjectionPoint(2);
const v3 = v2[2];
FuzzerInjectionPoint(3);
class C5 {

}
FuzzerInjectionPoint(5);
C5.maximumFractionDigits = v3;
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    return 83;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f7(a8) {
FuzzerInjectionPoint(10);
    return v3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(C5, "minimumFractionDigits", { configurable: true, get: f6, set: f7 });
FuzzerInjectionPoint(13);
function f9() {
FuzzerInjectionPoint(14);
    ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString(C5, C5);
FuzzerInjectionPoint(15);
    return v2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
C5[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(18);
try { JSON.parse(C5); } catch (e) {}