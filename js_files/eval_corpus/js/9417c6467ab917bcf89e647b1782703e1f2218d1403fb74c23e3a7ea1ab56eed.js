
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    class C8 {

        static {
FuzzerInjectionPoint(9);
            F1[C0] = this;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    function F10(a12, a13, a14) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let v16 = -2.0;
FuzzerInjectionPoint(16);
    const v17 = {};
FuzzerInjectionPoint(17);
    const v18 = ++v16;
FuzzerInjectionPoint(18);
    Math.cosh(F1);
FuzzerInjectionPoint(19);
    Math.tanh(v18);
FuzzerInjectionPoint(20);
    class C22 extends Uint8ClampedArray {

    }
FuzzerInjectionPoint(22);
    function f23() {
FuzzerInjectionPoint(23);
        eval();
FuzzerInjectionPoint(24);
        return f23;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    function F27(a29) {
FuzzerInjectionPoint(27);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    function f30() {
FuzzerInjectionPoint(30);
        return C0;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    function F31() {
FuzzerInjectionPoint(33);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    const v33 = new Int16Array();
FuzzerInjectionPoint(36);
    function f34(a35) {
FuzzerInjectionPoint(37);
        v33[6] = 10;
FuzzerInjectionPoint(38);
        return F1;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    return Int16Array;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f7();
FuzzerInjectionPoint(43);
f7();
FuzzerInjectionPoint(44);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(45);
f7();