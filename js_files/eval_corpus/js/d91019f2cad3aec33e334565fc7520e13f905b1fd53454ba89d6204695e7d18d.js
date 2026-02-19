
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
[2147483649,-14466,-65536,-9007199254740992,-15,4,127];
FuzzerInjectionPoint(5);
const v4 = delete C1?.c;
FuzzerInjectionPoint(6);
try { new v4(v2); } catch (e) {}
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    function f11() {
FuzzerInjectionPoint(9);
        const v16 = {

            p(a13, a14) {
FuzzerInjectionPoint(11);
                this.d = this;
FuzzerInjectionPoint(12);
                let v15 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        try { v16.p(); } catch (e) {}
FuzzerInjectionPoint(16);
        const v20 = Array(1000);
FuzzerInjectionPoint(17);
        v20.b = v20;
FuzzerInjectionPoint(18);
        function f21() {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        class C22 extends f21 {

            d = f21;

        }
FuzzerInjectionPoint(23);
        v16["p"]();
FuzzerInjectionPoint(24);
        return f11;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    const v25 = f11();
FuzzerInjectionPoint(27);
    f11();
FuzzerInjectionPoint(28);
    const v28 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(29);
    function f29(a30, a31) {
FuzzerInjectionPoint(30);
        function f32() {
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        v25();
FuzzerInjectionPoint(33);
        return a30;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    v28.toString = f29;
FuzzerInjectionPoint(36);
    class C34 extends Set {

        [v28] = v28;

    }
FuzzerInjectionPoint(39);
    return a10;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f8();
FuzzerInjectionPoint(42);
f8();
FuzzerInjectionPoint(43);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(44);
f8();