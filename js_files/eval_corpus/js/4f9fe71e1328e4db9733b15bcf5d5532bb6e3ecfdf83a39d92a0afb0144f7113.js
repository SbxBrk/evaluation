
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v29 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const t0 = a3.constructor;
FuzzerInjectionPoint(5);
            const v6 = t0();
FuzzerInjectionPoint(6);
            v6.d = v6;
FuzzerInjectionPoint(7);
            function f7() {
FuzzerInjectionPoint(8);
                return v6;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            const v8 = f7();
FuzzerInjectionPoint(11);
            const v9 = a4[0];
FuzzerInjectionPoint(12);
            const v10 = v9 ?? v9;
FuzzerInjectionPoint(13);
            let v11 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(14);
            const t10 = v11.__defineSetter__;
FuzzerInjectionPoint(15);
            const v13 = t10(v8);
FuzzerInjectionPoint(16);
            const v14 = v13 ?? v13;
FuzzerInjectionPoint(17);
            function f15() {
FuzzerInjectionPoint(18);
                eval(v13);
FuzzerInjectionPoint(19);
                for (let [i21, i22] = (() => {
FuzzerInjectionPoint(20);
                        10 | 10;
FuzzerInjectionPoint(21);
                        return [0, 10];
FuzzerInjectionPoint(22);
                    })();

                    i21;

                    ) {
FuzzerInjectionPoint(25);
                }
FuzzerInjectionPoint(26);
                return v10;
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            const v27 = f15();
FuzzerInjectionPoint(29);
            v27 ?? v27;
FuzzerInjectionPoint(30);
            return v14;
FuzzerInjectionPoint(31);
        },

    };
FuzzerInjectionPoint(33);
    try { v29.p(); } catch (e) {}
FuzzerInjectionPoint(34);
    return f1;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v31 = f1();
FuzzerInjectionPoint(37);
f1();
FuzzerInjectionPoint(38);
const v33 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(39);
function f34(a35, a36) {
FuzzerInjectionPoint(40);
    %OptimizeFunctionOnNextCall(v31);
FuzzerInjectionPoint(41);
    v31();
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
v33.toString = f34;
FuzzerInjectionPoint(44);
class C38 extends Set {

    [v33] = v33;

}