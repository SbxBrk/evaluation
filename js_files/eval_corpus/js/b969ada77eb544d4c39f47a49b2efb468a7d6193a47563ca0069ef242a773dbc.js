
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Uint16Array(); } catch (e) {}
FuzzerInjectionPoint(2);
new Uint16Array();
FuzzerInjectionPoint(3);
new Uint8Array();
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return Uint32Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F13(a15, a16) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    try { this.propertyIsEnumerable(); } catch (e) {}
FuzzerInjectionPoint(10);
    a15 + a15;
FuzzerInjectionPoint(11);
    a16 * a16;
FuzzerInjectionPoint(12);
    this.b = Uint16Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = F13?.constructor;
FuzzerInjectionPoint(15);
t13();
FuzzerInjectionPoint(16);
class C23 {

}
FuzzerInjectionPoint(18);
function f24(a25) {
FuzzerInjectionPoint(19);
    const v27 = new Uint16Array(65536);
FuzzerInjectionPoint(20);
    v27.join(Uint16Array);
FuzzerInjectionPoint(21);
    for (const v29 in v27) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
C23.constructor = f24;
FuzzerInjectionPoint(25);
const v30 = C23.constructor;
FuzzerInjectionPoint(26);
v30(v30, f24, C23, 65536);