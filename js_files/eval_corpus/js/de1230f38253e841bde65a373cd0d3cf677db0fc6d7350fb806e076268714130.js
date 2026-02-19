
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    function F4(a6, a7, a8) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let v10 = -2.0;
FuzzerInjectionPoint(8);
    Math.fround();
FuzzerInjectionPoint(9);
    const v18 = {

        [Uint8ClampedArray]: Uint8ClampedArray,

        d: 41803,

        __proto__: "execution",

        o(a15, a16) {
FuzzerInjectionPoint(14);
            a15 = this;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v18;
FuzzerInjectionPoint(18);
    const v19 = ++v10;
FuzzerInjectionPoint(19);
    Math.cosh();
FuzzerInjectionPoint(20);
    Math.tanh(v19);
FuzzerInjectionPoint(21);
    class C23 extends Uint8ClampedArray {

    }
FuzzerInjectionPoint(23);
    function f24() {
FuzzerInjectionPoint(24);
        eval();
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    function F28(a30) {
FuzzerInjectionPoint(27);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    function f32() {
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    ([17631,59285,9007199254740990]).unshift();
FuzzerInjectionPoint(32);
    function F35() {
FuzzerInjectionPoint(33);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(34);
        Int16Array();
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    const v40 = new Int16Array();
FuzzerInjectionPoint(37);
    function f41(a42) {
FuzzerInjectionPoint(38);
        v40[6] = 10;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f2();
FuzzerInjectionPoint(42);
f2();
FuzzerInjectionPoint(43);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(44);
f2();