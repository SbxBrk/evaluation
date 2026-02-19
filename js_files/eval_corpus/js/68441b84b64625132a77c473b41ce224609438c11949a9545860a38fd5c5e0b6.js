
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return F0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(8);
v4[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(9);
const v8 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(10);
const v9 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(11);
function f10() {
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f11(a12) {
FuzzerInjectionPoint(15);
    return v4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(v9, "g", { configurable: true, get: f10, set: f11 });
FuzzerInjectionPoint(18);
const v21 = {

    m(a14, a15, a16) {
FuzzerInjectionPoint(20);
        function f17() {
FuzzerInjectionPoint(21);
            return f10;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        function f18(a19) {
FuzzerInjectionPoint(24);
            return this;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        Object.defineProperty(a15, "g", { enumerable: true, get: f17, set: f18 });
FuzzerInjectionPoint(27);
        new a16(v4, v4);
FuzzerInjectionPoint(28);
        return v4;
FuzzerInjectionPoint(29);
    },

};
FuzzerInjectionPoint(31);
try { v21.m(v8, v9, Date); } catch (e) {}