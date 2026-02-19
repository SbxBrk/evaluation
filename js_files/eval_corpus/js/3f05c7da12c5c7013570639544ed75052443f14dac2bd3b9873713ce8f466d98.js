
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v13 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            class C7 {

                static {
FuzzerInjectionPoint(8);
                    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(9);
                    }
FuzzerInjectionPoint(10);
                }

            }
FuzzerInjectionPoint(12);
            try { ("n").matchAll(); } catch (e) {}
FuzzerInjectionPoint(13);
            let v12 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    const v15 = v13["p"]();
FuzzerInjectionPoint(17);
    try { v15.valueOf(v13); } catch (e) {}
FuzzerInjectionPoint(18);
    return f2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v17 = f2();
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
const v19 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f20(a21, a22) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(25);
    v17();
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v19.toString = f20;
FuzzerInjectionPoint(28);
class C24 extends Set {

    [v19] = v19;

}