
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 extends f2 {

}
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C10 {

}
FuzzerInjectionPoint(11);
function f12(a13, a14) {
FuzzerInjectionPoint(12);
    a14--;
FuzzerInjectionPoint(13);
    a13--;
FuzzerInjectionPoint(14);
    if (a14--) {
FuzzerInjectionPoint(15);
        C3.__proto__ = Float32Array;
FuzzerInjectionPoint(16);
    } else {
FuzzerInjectionPoint(17);
        C10 = Float32Array;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    let v18 = a13 ?? a13;
FuzzerInjectionPoint(20);
    v18++;
FuzzerInjectionPoint(21);
    const v20 = { __proto__: f0 };
FuzzerInjectionPoint(22);
    const v21 = a14 >>> a14;
FuzzerInjectionPoint(23);
    const v22 = {

        [a13]: a13,

        d: WeakSet,

        [WeakSet]: a14,

        h: v18,

        g: -7839n,

        a: a14,

        [f0]: WeakSet,

        e: v21,

        [a14]: WeakSet,

        b: C10,

    };
FuzzerInjectionPoint(35);
    try { v22(); } catch (e) {}
FuzzerInjectionPoint(36);
    v22[0] = v22;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
try { f12(f6, -7839n); } catch (e) {}
FuzzerInjectionPoint(39);
const v27 = new Uint8Array(255);
FuzzerInjectionPoint(40);
v27.find(f12);