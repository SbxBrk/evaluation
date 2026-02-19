
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1024;
FuzzerInjectionPoint(2);
const v1 = [-11311];
FuzzerInjectionPoint(3);
const v3 = new Set();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        v0 **= v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let [v6] = v3;
FuzzerInjectionPoint(9);
    const v45 = {

        p(a8, a9) {
FuzzerInjectionPoint(11);
            a8.prototype = a8;
FuzzerInjectionPoint(12);
            a9--;
FuzzerInjectionPoint(13);
            function f12() {
FuzzerInjectionPoint(14);
                let v13 = -163530867;
FuzzerInjectionPoint(15);
                const v14 = v13++;
FuzzerInjectionPoint(16);
                v14 > v14;
FuzzerInjectionPoint(17);
                function f16(a17) {
FuzzerInjectionPoint(18);
                    const v18 = { a: v13 };
FuzzerInjectionPoint(19);
                }
FuzzerInjectionPoint(20);
                try { f16(); } catch (e) {}
FuzzerInjectionPoint(21);
                f16();
FuzzerInjectionPoint(22);
                return Int32Array;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            f12();
FuzzerInjectionPoint(25);
            f12();
FuzzerInjectionPoint(26);
            const v23 = a9[0];
FuzzerInjectionPoint(27);
            v23 ?? v23;
FuzzerInjectionPoint(28);
            v23 ?? v23;
FuzzerInjectionPoint(29);
            v23 ?? v23;
FuzzerInjectionPoint(30);
            let v27 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(31);
            try { v27(); } catch (e) {}
FuzzerInjectionPoint(32);
            function f29() {
FuzzerInjectionPoint(33);
                [536870912,4];
FuzzerInjectionPoint(34);
                for (let [i34, i35] = (() => {
FuzzerInjectionPoint(35);
                        10 | 10;
FuzzerInjectionPoint(36);
                        return [0, 10];
FuzzerInjectionPoint(37);
                    })();

                    i35 % i35, i34;

                    ) {
FuzzerInjectionPoint(40);
                }
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            f29();
FuzzerInjectionPoint(43);
            v1["keys"]();
FuzzerInjectionPoint(44);
            try { v27.valueOf(); } catch (e) {}
FuzzerInjectionPoint(45);
            return v27;
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    let v46;
FuzzerInjectionPoint(49);
    try { v46 = v45.p(f4); } catch (e) {}
FuzzerInjectionPoint(50);
    v46.valueOf();
FuzzerInjectionPoint(51);
    const v49 = v45["p"]("p");
FuzzerInjectionPoint(52);
    try { v49.valueOf(); } catch (e) {}
FuzzerInjectionPoint(53);
    const v55 = {

        set a(a52) {
FuzzerInjectionPoint(55);
            eval();
FuzzerInjectionPoint(56);
        },

    };
FuzzerInjectionPoint(58);
    return f4;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
const v56 = f4();
FuzzerInjectionPoint(61);
f4();
FuzzerInjectionPoint(62);
const v58 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(63);
function f59(a60, a61) {
FuzzerInjectionPoint(64);
    %OptimizeFunctionOnNextCall(v56);
FuzzerInjectionPoint(65);
    v56();
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
v58.toString = f59;
FuzzerInjectionPoint(68);
class C63 extends Set {

    [v58] = v58;

}