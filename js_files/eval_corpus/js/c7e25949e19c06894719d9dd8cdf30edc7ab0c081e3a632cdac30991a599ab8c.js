
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    const v8 = {

        p(a3, a4) {
FuzzerInjectionPoint(7);
            let v5 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
            function f6(a7) {
FuzzerInjectionPoint(9);
                return a3;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            v5.constructor = f6;
FuzzerInjectionPoint(12);
            return v5;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    const v10 = v8["p"]();
FuzzerInjectionPoint(16);
    v10.constructor = f0;
FuzzerInjectionPoint(17);
    v10.constructor;
FuzzerInjectionPoint(18);
    const v13 = {

        get f() {
FuzzerInjectionPoint(20);
            return f1;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return f1;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v14 = f1();
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);
const v17 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(28);
function f18(a19, a20) {
FuzzerInjectionPoint(29);
    %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(30);
    v14();
FuzzerInjectionPoint(31);
    return a19;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
v17.toString = f18;
FuzzerInjectionPoint(34);
class C22 extends Set {

    [v17] = v17;

}