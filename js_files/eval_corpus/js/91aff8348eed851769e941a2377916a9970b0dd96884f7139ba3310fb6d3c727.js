
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1120764774,8,-3,-2,-2,3,-4294967297,-65535];
FuzzerInjectionPoint(2);
const v5 = new Set(v0);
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
    const v12 = new F7();
FuzzerInjectionPoint(12);
    new F7(v12);
FuzzerInjectionPoint(13);
    const v14 = /[^D\P{scx=Greek}]/mdvgy;
FuzzerInjectionPoint(14);
    class C15 {

        constructor(a17, a18, a19, a20) {
FuzzerInjectionPoint(16);
            arguments[1] = arguments;
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    new C15(C15, v14, v14);
FuzzerInjectionPoint(20);
    [1253557978,-2147483647,7,-6446,8,1327332330,-65536];
FuzzerInjectionPoint(21);
    const v24 = {};
FuzzerInjectionPoint(22);
    let [v25] = v5;
FuzzerInjectionPoint(23);
    const v32 = {

        p(a27, a28) {
FuzzerInjectionPoint(25);
            a28[0];
FuzzerInjectionPoint(26);
            let v30 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(27);
            return a28;
FuzzerInjectionPoint(28);
        },

        ...v0,

        ..."h",

        536870912: "10000",

        next() {
FuzzerInjectionPoint(33);
            return this;
FuzzerInjectionPoint(34);
        },

    };
FuzzerInjectionPoint(36);
    v32.p(f6, 1073741824);
FuzzerInjectionPoint(37);
    class C34 {

    }
FuzzerInjectionPoint(39);
    [1429948797,-12965583,-1765297828,-1105113881,127];
FuzzerInjectionPoint(40);
    const v36 = [-256,1166923293,-16,12761,-9840,1073741824];
FuzzerInjectionPoint(41);
    function f37(a38, a39) {
FuzzerInjectionPoint(42);
        const v40 = { b: C34 };
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    f37(v36);
FuzzerInjectionPoint(45);
    const v43 = {

        get f() {
FuzzerInjectionPoint(47);
            return this;
FuzzerInjectionPoint(48);
        },

    };
FuzzerInjectionPoint(50);
    return f6;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v44 = f6();
FuzzerInjectionPoint(53);
f6();
FuzzerInjectionPoint(54);
const v46 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(55);
function f47(a48, a49) {
FuzzerInjectionPoint(56);
    %OptimizeFunctionOnNextCall(v44);
FuzzerInjectionPoint(57);
    v44();
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
v46.toString = f47;
FuzzerInjectionPoint(60);
class C51 extends Set {

    [v46] = v46;

}