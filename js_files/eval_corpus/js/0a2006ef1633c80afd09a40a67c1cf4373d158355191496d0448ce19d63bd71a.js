
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v4 = new Proxy(C2, Reflect);
FuzzerInjectionPoint(4);
const v5 = constructor();
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    return C2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v5.constructor = f6;
FuzzerInjectionPoint(9);
const v8 = v5.Intl.DateTimeFormat;
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    function f10() {
FuzzerInjectionPoint(12);
        v4.__proto__ = f10["exec"]();
FuzzerInjectionPoint(13);
        return f10;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f10.exec = constructor;
FuzzerInjectionPoint(16);
    return f10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
Object.defineProperty(v8, "valueOf", { enumerable: true, get: f9 });
FuzzerInjectionPoint(19);
const v13 = v8(C2, v8, Reflect);
FuzzerInjectionPoint(20);
try { v13.formatRange(v8, v8); } catch (e) {}