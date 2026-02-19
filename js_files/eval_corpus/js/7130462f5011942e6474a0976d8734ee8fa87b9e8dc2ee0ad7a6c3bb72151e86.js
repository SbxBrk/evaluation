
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
                let v7 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(7);
            },

        };
FuzzerInjectionPoint(9);
        try { v8.p(v8); } catch (e) {}
FuzzerInjectionPoint(10);
        v8["p"]();
FuzzerInjectionPoint(11);
        const v13 = {

            get f() {
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        return f3;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v14 = f3();
FuzzerInjectionPoint(18);
    f3();
FuzzerInjectionPoint(19);
    const v17 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
    function f18(a19, a20) {
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(22);
        v14();
FuzzerInjectionPoint(23);
        return a19;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    v17.toString = f18;
FuzzerInjectionPoint(26);
    class C22 extends Set {

        [v17] = v17;

    }
FuzzerInjectionPoint(29);
    return a2;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0();
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(34);
f0();