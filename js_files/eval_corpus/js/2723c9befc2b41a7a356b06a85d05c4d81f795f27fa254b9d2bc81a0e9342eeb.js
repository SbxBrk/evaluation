
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v13 = {

        p(a5, a6) {
FuzzerInjectionPoint(7);
            let v7 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
            function f8(a9, a10) {
FuzzerInjectionPoint(9);
                v2["entries"](Set, ..."entries");
FuzzerInjectionPoint(10);
                return a9;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            v7.valueOf = f8;
FuzzerInjectionPoint(13);
            return v7;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v13["p"]().valueOf(v2);
FuzzerInjectionPoint(17);
    return f3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v17 = f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
const v19 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
function f20(a21, a22) {
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(24);
    v17();
FuzzerInjectionPoint(25);
    return a22;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v19.toString = f20;
FuzzerInjectionPoint(28);
class C24 extends C1 {

    [v19] = v19;

}