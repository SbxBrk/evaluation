
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    const v26 = {

        p(a7, a8) {
FuzzerInjectionPoint(8);
            C2[0];
FuzzerInjectionPoint(9);
            let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(10);
            super["size"] = "size";
FuzzerInjectionPoint(11);
            function F11(a13, a14) {
FuzzerInjectionPoint(12);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
                this.c = a8;
FuzzerInjectionPoint(14);
                this.b = C0;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            new F11();
FuzzerInjectionPoint(17);
            const v16 = new F11();
FuzzerInjectionPoint(18);
            function F17(a19, a20, a21) {
FuzzerInjectionPoint(19);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
                this.c = a21;
FuzzerInjectionPoint(21);
                this.g = a19;
FuzzerInjectionPoint(22);
                this.d = a21;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            const v22 = new F17();
FuzzerInjectionPoint(25);
            const v24 = v22.toString(-1000.0);
FuzzerInjectionPoint(26);
            new F11(v16, v24);
FuzzerInjectionPoint(27);
            return v24;
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    try { v26.p(f5, 1073741824); } catch (e) {}
FuzzerInjectionPoint(31);
    v26["p"]();
FuzzerInjectionPoint(32);
    return f5;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v30 = f5();
FuzzerInjectionPoint(35);
f5();
FuzzerInjectionPoint(36);
const v32 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(37);
function f33(a34, a35) {
FuzzerInjectionPoint(38);
    %OptimizeFunctionOnNextCall(v30);
FuzzerInjectionPoint(39);
    v30();
FuzzerInjectionPoint(40);
    return a35;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
v32.toString = f33;
FuzzerInjectionPoint(43);
class C37 extends Set {

    [v32] = v32;

}