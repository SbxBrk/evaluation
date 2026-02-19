
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13,5,-10,-9007199254740990,1073741825,-697693724,15];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        const v12 = {

            p(a6, a7) {
FuzzerInjectionPoint(6);
                this.d = this;
FuzzerInjectionPoint(7);
                let v8 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
                return a3;
FuzzerInjectionPoint(9);
            },

            ...v0,

            __proto__: f4,

            valueOf(a10, a11) {
FuzzerInjectionPoint(13);
                return v0;
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        try { v12.p(v12, f1, a3, f1, v12); } catch (e) {}
FuzzerInjectionPoint(17);
        const v16 = Array(1000);
FuzzerInjectionPoint(18);
        v16.b = v16;
FuzzerInjectionPoint(19);
        function f17() {
FuzzerInjectionPoint(20);
            return f4;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        class C18 extends f17 {

            d = f17;

        }
FuzzerInjectionPoint(25);
        v12["p"]();
FuzzerInjectionPoint(26);
        return f4;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    const v21 = f4();
FuzzerInjectionPoint(29);
    f4();
FuzzerInjectionPoint(30);
    const v24 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(31);
    function f25(a26, a27) {
FuzzerInjectionPoint(32);
        v21();
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    v24.toString = f25;
FuzzerInjectionPoint(35);
    class C29 extends Set {

        [v24] = v24;

    }
FuzzerInjectionPoint(38);
    return v0;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v30 = f1();
FuzzerInjectionPoint(41);
f1(f1, f1);
FuzzerInjectionPoint(42);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(43);
f1(v30, v30);