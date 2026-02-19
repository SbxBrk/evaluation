
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1120764774,8,-3,-2,-2,3,-4294967297,-65535];
FuzzerInjectionPoint(2);
const v5 = new Set();
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    function F7(a9) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        function f10() {
FuzzerInjectionPoint(7);
            return a9;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f10();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v12 = new F7(F7);
FuzzerInjectionPoint(12);
    new F7(v12);
FuzzerInjectionPoint(13);
    v5.delete();
FuzzerInjectionPoint(14);
    let [v15] = v5;
FuzzerInjectionPoint(15);
    const v22 = {

        p(a17, a18) {
FuzzerInjectionPoint(17);
            a18[0];
FuzzerInjectionPoint(18);
            let v20 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(19);
            return 1073741824;
FuzzerInjectionPoint(20);
        },

        ...v0,

        ..."h",

        536870912: "10000",

        next() {
FuzzerInjectionPoint(25);
            return this;
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    v22.p(f6, 1073741824);
FuzzerInjectionPoint(29);
    v22["p"]("p", "p");
FuzzerInjectionPoint(30);
    const v27 = {

        get f() {
FuzzerInjectionPoint(32);
            return this;
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    return f6;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v28 = f6();
FuzzerInjectionPoint(38);
f6();
FuzzerInjectionPoint(39);
const v30 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(40);
function f31(a32, a33) {
FuzzerInjectionPoint(41);
    %OptimizeFunctionOnNextCall(v28);
FuzzerInjectionPoint(42);
    v28();
FuzzerInjectionPoint(43);
    return a33;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
v30.toString = f31;
FuzzerInjectionPoint(46);
class C35 extends Set {

    [v30] = v30;

}