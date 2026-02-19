
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-11311];
FuzzerInjectionPoint(2);
const v3 = new Set();
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        v3.delete(Set);
FuzzerInjectionPoint(6);
    } catch(e6) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let [v7] = v3;
FuzzerInjectionPoint(9);
    const v8 = v7 ?? v7;
FuzzerInjectionPoint(10);
    const v46 = {

        p(a10, a11) {
FuzzerInjectionPoint(12);
            const v12 = a10.constructor;
FuzzerInjectionPoint(13);
            try { v12(); } catch (e) {}
FuzzerInjectionPoint(14);
            function f14() {
FuzzerInjectionPoint(15);
                let v15 = -163530867;
FuzzerInjectionPoint(16);
                v15++;
FuzzerInjectionPoint(17);
                function f17(a18) {
FuzzerInjectionPoint(18);
                    const v19 = { a: v15 };
FuzzerInjectionPoint(19);
                }
FuzzerInjectionPoint(20);
                return f17();
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            f14();
FuzzerInjectionPoint(23);
            f14();
FuzzerInjectionPoint(24);
            a10.e = a10;
FuzzerInjectionPoint(25);
            const v23 = a11[0];
FuzzerInjectionPoint(26);
            v23 ?? v23;
FuzzerInjectionPoint(27);
            const v25 = v23 ?? v23;
FuzzerInjectionPoint(28);
            v25 ?? v25;
FuzzerInjectionPoint(29);
            let v27 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(30);
            function f28() {
FuzzerInjectionPoint(31);
                for (let i31 = 0, i32 = 10;

                    (() => {
FuzzerInjectionPoint(33);
                        i32 << i32;
FuzzerInjectionPoint(34);
                        i32 % i32;
FuzzerInjectionPoint(35);
                        const v35 = i31 !== i31;
FuzzerInjectionPoint(36);
                        v35 && v35;
FuzzerInjectionPoint(37);
                        return i31;
FuzzerInjectionPoint(38);
                    })();

                    ) {
FuzzerInjectionPoint(40);
                }
FuzzerInjectionPoint(41);
                return a11;
FuzzerInjectionPoint(42);
            }
FuzzerInjectionPoint(43);
            f28();
FuzzerInjectionPoint(44);
            v7 << v8;
FuzzerInjectionPoint(45);
            v0["keys"]();
FuzzerInjectionPoint(46);
            try { v27.valueOf(); } catch (e) {}
FuzzerInjectionPoint(47);
            return v27;
FuzzerInjectionPoint(48);
        },

    };
FuzzerInjectionPoint(50);
    let v47;
FuzzerInjectionPoint(51);
    try { v47 = v46.p(f4, 1073741824); } catch (e) {}
FuzzerInjectionPoint(52);
    try { v47.valueOf(); } catch (e) {}
FuzzerInjectionPoint(53);
    const v50 = v46["p"]("p", "p");
FuzzerInjectionPoint(54);
    try { v50.valueOf(); } catch (e) {}
FuzzerInjectionPoint(55);
    let v52;
FuzzerInjectionPoint(56);
    try { v52 = v50.valueOf(); } catch (e) {}
FuzzerInjectionPoint(57);
    v52 >>> v52;
FuzzerInjectionPoint(58);
    v50.dotAll;
FuzzerInjectionPoint(59);
    const v60 = {

        get f() {
FuzzerInjectionPoint(61);
            return this;
FuzzerInjectionPoint(62);
        },

        set a(a57) {
FuzzerInjectionPoint(64);
            eval();
FuzzerInjectionPoint(65);
        },

    };
FuzzerInjectionPoint(67);
    return f4;
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
const v61 = f4();
FuzzerInjectionPoint(70);
f4();
FuzzerInjectionPoint(71);
const v63 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(72);
function f64(a65, a66) {
FuzzerInjectionPoint(73);
    %OptimizeFunctionOnNextCall(v61);
FuzzerInjectionPoint(74);
    v61();
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
v63.toString = f64;
FuzzerInjectionPoint(77);
class C68 extends Set {

    [v63] = v63;

}