
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2) {
FuzzerInjectionPoint(5);
    return {};
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = f1();
FuzzerInjectionPoint(8);
const v6 = new Uint32Array(v4, Uint32Array, f0);
FuzzerInjectionPoint(9);
class C7 {

}
FuzzerInjectionPoint(11);
function f9(a10, a11) {
FuzzerInjectionPoint(12);
    a10 + a10;
FuzzerInjectionPoint(13);
    -a11;
FuzzerInjectionPoint(14);
    const v14 = {

        [a10]: a10,

        [WeakSet]: a11,

        h: a10,

        [a11]: WeakSet,

        b: C7,

        __proto__: v6,

        c: f0,

        [v4]: v4,

    };
FuzzerInjectionPoint(24);
    v14[0] = v14;
FuzzerInjectionPoint(25);
    const v15 = v14[0];
FuzzerInjectionPoint(26);
    try { v15(); } catch (e) {}
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v19 = new Uint8Array(255);
FuzzerInjectionPoint(29);
v19.find(f9);