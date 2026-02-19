
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -64992;
FuzzerInjectionPoint(2);
function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v8 = Uint32Array(v0, a2, v0);
FuzzerInjectionPoint(4);
    yield* [-1.0309758239023782e+308,-8.045909501473498e+307];
FuzzerInjectionPoint(5);
    ++v0;
FuzzerInjectionPoint(6);
    let v11 = undefined;
FuzzerInjectionPoint(7);
    v11 = v8;
FuzzerInjectionPoint(8);
    function f12() {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f13() {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f14() {
FuzzerInjectionPoint(13);
        return f13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    class C15 extends Int16Array {

    }
FuzzerInjectionPoint(17);
    C15(f12);
FuzzerInjectionPoint(18);
    function f17(a18, a19) {
FuzzerInjectionPoint(19);
        return Int16Array;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f17.g = f17;
FuzzerInjectionPoint(22);
    function f20() {
FuzzerInjectionPoint(23);
        return a4;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    class C21 extends f20 {

    }
FuzzerInjectionPoint(27);
    function F22(a24) {
FuzzerInjectionPoint(28);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    Float32Array(F22);
FuzzerInjectionPoint(31);
    function f27() {
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    f27();
FuzzerInjectionPoint(34);
    return a5;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v29 = f1();
FuzzerInjectionPoint(37);
const v30 = f1(v0, v0, v29, v29);
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(39);
f1(v0, v30, v29, f1);