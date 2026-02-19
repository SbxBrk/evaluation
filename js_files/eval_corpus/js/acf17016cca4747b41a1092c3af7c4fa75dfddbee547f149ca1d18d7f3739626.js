
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\u{12345}\u{23456}a??/ugi;
FuzzerInjectionPoint(2);
const v1 = /xyz{0,1}?/sgiy;
FuzzerInjectionPoint(3);
const v3 = Symbol.toPrimitive;
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    return Reflect.apply(v0.test, v3, a5);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F9(a11, a12) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F9.constructor = f4;
FuzzerInjectionPoint(11);
const v13 = F9.constructor;
FuzzerInjectionPoint(12);
try { v13(v1); } catch (e) {}
FuzzerInjectionPoint(13);