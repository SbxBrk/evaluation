
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v9 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            const v4 = this?.__lookupGetter__;
FuzzerInjectionPoint(5);
            v4.d = v4;
FuzzerInjectionPoint(6);
            try { new v4(); } catch (e) {}
FuzzerInjectionPoint(7);
            this.d = this;
FuzzerInjectionPoint(8);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(9);
            let v7;
FuzzerInjectionPoint(10);
            try { v7 = v6.valueOf(); } catch (e) {}
FuzzerInjectionPoint(11);
            v7 >> v7;
FuzzerInjectionPoint(12);
            return v6;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    const v12 = v9["p"]().valueOf();
FuzzerInjectionPoint(16);
    v12 != v12;
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(20);
const v15 = f0();
FuzzerInjectionPoint(21);
const v17 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
function f18(a19, a20) {
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(24);
    v15();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v17.toString = f18;
FuzzerInjectionPoint(27);
class C22 extends Set {

    [v17] = v17;

}