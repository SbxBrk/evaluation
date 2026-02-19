
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C2 extends f1 {

}
FuzzerInjectionPoint(5);
const v5 = new Float32Array();
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C11 {

}
FuzzerInjectionPoint(10);
function f13(a14, a15) {
FuzzerInjectionPoint(11);
    a15--;
FuzzerInjectionPoint(12);
    a14--;
FuzzerInjectionPoint(13);
    if (a15--) {
FuzzerInjectionPoint(14);
        C2.__proto__ = v5;
FuzzerInjectionPoint(15);
    } else {
FuzzerInjectionPoint(16);
        C11 = Float32Array;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    let v19 = a14 ?? a14;
FuzzerInjectionPoint(19);
    v19++;
FuzzerInjectionPoint(20);
    a15 | a15;
FuzzerInjectionPoint(21);
    a15 + a15;
FuzzerInjectionPoint(22);
    a15 != a15;
FuzzerInjectionPoint(23);
    const v24 = a15 >>> a15;
FuzzerInjectionPoint(24);
    v24 - v24;
FuzzerInjectionPoint(25);
    const v26 = {

        [a14]: a14,

        d: WeakSet,

        [WeakSet]: a15,

        h: a14,

        [a15]: WeakSet,

        b: C11,

    };
FuzzerInjectionPoint(33);
    const v27 = v26?.__defineSetter__;
FuzzerInjectionPoint(34);
    try { new v27(a15, Float32Array); } catch (e) {}
FuzzerInjectionPoint(35);
    v26[0] = v26;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
try { f13(f7, -7839n); } catch (e) {}
FuzzerInjectionPoint(38);
const v32 = new Uint8Array(255);
FuzzerInjectionPoint(39);
v32.find(f13);