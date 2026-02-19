
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static #g;

}
FuzzerInjectionPoint(4);
new C1();
FuzzerInjectionPoint(5);
new C1();
FuzzerInjectionPoint(6);
const v5 = [-11311];
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v42 = {

        p(a10, a11) {
FuzzerInjectionPoint(12);
            a10.prototype = a10;
FuzzerInjectionPoint(13);
            a11--;
FuzzerInjectionPoint(14);
            function f13() {
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            f13();
FuzzerInjectionPoint(17);
            f13();
FuzzerInjectionPoint(18);
            a11 ?? a11;
FuzzerInjectionPoint(19);
            a11 ?? a11;
FuzzerInjectionPoint(20);
            let v19 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(21);
            class C20 {

            }
FuzzerInjectionPoint(23);
            function f21() {
FuzzerInjectionPoint(24);
                function f22() {
FuzzerInjectionPoint(25);
                    const v24 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(26);
                    for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(27);
                        v25 - v25;
FuzzerInjectionPoint(28);
                        ([v24,-163530867,v24]).pop();
FuzzerInjectionPoint(29);
                    }
FuzzerInjectionPoint(30);
                }
FuzzerInjectionPoint(31);
                f22();
FuzzerInjectionPoint(32);
                for (let [i33, i34] = (() => {
FuzzerInjectionPoint(33);
                        10 | 10;
FuzzerInjectionPoint(34);
                        return [0, 10];
FuzzerInjectionPoint(35);
                    })();

                    i33;

                    ) {
FuzzerInjectionPoint(38);
                }
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            f21();
FuzzerInjectionPoint(41);
            v5["keys"]();
FuzzerInjectionPoint(42);
            return v19;
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    let v43;
FuzzerInjectionPoint(46);
    try { v43 = v42.p(f7); } catch (e) {}
FuzzerInjectionPoint(47);
    v43.valueOf();
FuzzerInjectionPoint(48);
    const v46 = v42["p"]("p");
FuzzerInjectionPoint(49);
    try { v46.valueOf(); } catch (e) {}
FuzzerInjectionPoint(50);
    const v50 = {

        set a(a49) {
FuzzerInjectionPoint(52);
        },

    };
FuzzerInjectionPoint(54);
    return f7;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
const v51 = f7();
FuzzerInjectionPoint(57);
f7();
FuzzerInjectionPoint(58);
const v53 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(59);
function f54(a55, a56) {
FuzzerInjectionPoint(60);
    %OptimizeFunctionOnNextCall(v51);
FuzzerInjectionPoint(61);
    v51();
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
v53.toString = f54;
FuzzerInjectionPoint(64);
class C58 extends Set {

    [v53] = v53;

}