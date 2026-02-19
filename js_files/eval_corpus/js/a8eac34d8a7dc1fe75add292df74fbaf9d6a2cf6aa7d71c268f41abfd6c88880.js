
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = 8;
FuzzerInjectionPoint(4);
    this.e = 8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = new F1();
FuzzerInjectionPoint(7);
function F5(a7) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    this.f = a7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = new F5(v4);
FuzzerInjectionPoint(12);
try { v8(1771087246, v8, v8, v8); } catch (e) {}
FuzzerInjectionPoint(13);
const v10 = { __proto__: v4 };
FuzzerInjectionPoint(14);
new Uint8Array(1771087246);
FuzzerInjectionPoint(15);