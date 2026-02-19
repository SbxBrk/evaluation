
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v14 = {

            m(a6, a7, a8) {
FuzzerInjectionPoint(5);
                for (const v9 of a8) {
FuzzerInjectionPoint(6);
                }
FuzzerInjectionPoint(7);
            },

            p(a11, a12) {
FuzzerInjectionPoint(9);
                this.a = this;
FuzzerInjectionPoint(10);
                let v13 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        try { v14.m(a2, v14, v14); } catch (e) {}
FuzzerInjectionPoint(14);
        v14.p(v14);
FuzzerInjectionPoint(15);
        v14["p"]();
FuzzerInjectionPoint(16);
        const v20 = {

            get f() {
FuzzerInjectionPoint(18);
            },

        };
FuzzerInjectionPoint(20);
        return f4;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    try { f4(); } catch (e) {}
FuzzerInjectionPoint(23);
    const v22 = f4();
FuzzerInjectionPoint(24);
    const v23 = f4();
FuzzerInjectionPoint(25);
    const t23 = 2147483648;
FuzzerInjectionPoint(26);
    t23.length = 2147483648;
FuzzerInjectionPoint(27);
    v23();
FuzzerInjectionPoint(28);
    const v26 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(29);
    function f27(a28, a29) {
FuzzerInjectionPoint(30);
        %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(31);
        v22();
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    v26.toString = f27;
FuzzerInjectionPoint(34);
    class C31 extends Set {

        [v26] = v26;

    }
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f1();
FuzzerInjectionPoint(39);
f1();
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(41);
f1();