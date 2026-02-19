
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = Infinity;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v11 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            function F6() {
FuzzerInjectionPoint(6);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
                let v9;
FuzzerInjectionPoint(10);
                try { v9 = F6(); } catch (e) {}
FuzzerInjectionPoint(11);
                v8 = v9;
FuzzerInjectionPoint(12);
                let v10 = new WebAssembly.Global({ value: "i32", mutable: true }, 0);
FuzzerInjectionPoint(13);
                ({"g":v0,...v10} = F6);
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return a5;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v11["p"]();
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v14 = f2();
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
const v16 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f17(a18, a19) {
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(26);
    v14();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
v16.toString = f17;
FuzzerInjectionPoint(29);
class C21 extends Set {

    [v16] = v16;

}