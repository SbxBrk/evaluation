
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        const v11 = {

            p(a8, a9) {
FuzzerInjectionPoint(7);
                this.d = this;
FuzzerInjectionPoint(8);
                let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        try { v11.p(v11); } catch (e) {}
FuzzerInjectionPoint(12);
        const v15 = Array(1000);
FuzzerInjectionPoint(13);
        v15.b = v15;
FuzzerInjectionPoint(14);
        function f16() {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        class C17 extends f16 {

            d = f16;

        }
FuzzerInjectionPoint(19);
        v11["p"]();
FuzzerInjectionPoint(20);
        const v21 = {

            get f() {
FuzzerInjectionPoint(22);
            },

        };
FuzzerInjectionPoint(24);
        return f6;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    const v22 = f6();
FuzzerInjectionPoint(27);
    f6();
FuzzerInjectionPoint(28);
    const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(29);
    let v26 = new WebAssembly.Memory({ initial: 5, maximum: 62875, address: 'i32' });
FuzzerInjectionPoint(30);
    try { v25.compile("r"); } catch (e) {}
FuzzerInjectionPoint(31);
    let v29 = -9007199254740991;
FuzzerInjectionPoint(32);
    const v30 = v29++;
FuzzerInjectionPoint(33);
    --C1;
FuzzerInjectionPoint(34);
    Math.hypot(C1);
FuzzerInjectionPoint(35);
    v29 << v30;
FuzzerInjectionPoint(36);
    function f34(a35, a36) {
FuzzerInjectionPoint(37);
        v22();
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    v25.toString = f34;
FuzzerInjectionPoint(40);
    class C38 extends Set {

        [v25] = v25;

    }
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f3();
FuzzerInjectionPoint(45);
f3();
FuzzerInjectionPoint(46);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(47);
f3();