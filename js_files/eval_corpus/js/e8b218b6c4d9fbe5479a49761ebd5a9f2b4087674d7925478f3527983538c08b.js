
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v8 = {

            p(a5, a6) {
FuzzerInjectionPoint(5);
                this.d = this;
FuzzerInjectionPoint(6);
                this.d = this;
FuzzerInjectionPoint(7);
                let v7 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
                return f3;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        v8.d = v8;
FuzzerInjectionPoint(12);
        try { v8.p(); } catch (e) {}
FuzzerInjectionPoint(13);
        const v12 = Array(1000);
FuzzerInjectionPoint(14);
        v12.b = a1;
FuzzerInjectionPoint(15);
        v12.b = v12;
FuzzerInjectionPoint(16);
        function f13() {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        class C14 extends f13 {

            d = f13;

        }
FuzzerInjectionPoint(21);
        v8["p"]();
FuzzerInjectionPoint(22);
        return f3;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v17 = f3();
FuzzerInjectionPoint(25);
    f3();
FuzzerInjectionPoint(26);
    const v20 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(27);
    function f21(a22, a23) {
FuzzerInjectionPoint(28);
        v17();
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    v20.toString = f21;
FuzzerInjectionPoint(31);
    class C25 extends Set {

        [v20] = v20;

    }
FuzzerInjectionPoint(34);
    return f0;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f0();
FuzzerInjectionPoint(37);
const v27 = f0();
FuzzerInjectionPoint(38);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(39);
f0(v27, f0);