
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v1.delete(f2);
FuzzerInjectionPoint(5);
    } catch(e4) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let [v5] = v1;
FuzzerInjectionPoint(8);
    const v6 = v5 ?? v5;
FuzzerInjectionPoint(9);
    const v41 = {

        p(a8, a9) {
FuzzerInjectionPoint(11);
            new Float32Array();
FuzzerInjectionPoint(12);
            try { Symbol(); } catch (e) {}
FuzzerInjectionPoint(13);
            function f15() {
FuzzerInjectionPoint(14);
                let v17 = 4096;
FuzzerInjectionPoint(15);
                let v18 = 1000000000000.0;
FuzzerInjectionPoint(16);
                const v21 = {

                    ["tHS"]: "tHS",

                    __proto__: "tHS",

                    a: "tHS",

                    e: "tHS",

                    set b(a20) {
FuzzerInjectionPoint(22);
                        v17 |= v17;
FuzzerInjectionPoint(23);
                        v18 = a20;
FuzzerInjectionPoint(24);
                    },

                    h: v18,

                    f: v17,

                    c: "tHS",

                    d: "tHS",

                };
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
            const v22 = f15();
FuzzerInjectionPoint(32);
            const v23 = f15();
FuzzerInjectionPoint(33);
            f15();
FuzzerInjectionPoint(34);
            const v25 = [v23,f15,f15,v22];
FuzzerInjectionPoint(35);
            class C27 {

                [10000];

                static #c = 158;

                h;

                static #valueOf(a29) {
FuzzerInjectionPoint(40);
                    return v25;
FuzzerInjectionPoint(41);
                }

            }
FuzzerInjectionPoint(43);
            C27.name = C27;
FuzzerInjectionPoint(44);
            const v30 = new C27();
FuzzerInjectionPoint(45);
            v30[10000] = v30;
FuzzerInjectionPoint(46);
            function f31() {
FuzzerInjectionPoint(47);
                v30.e = [-829559078,10,7,1073741824,3,10038,3,-1333253819];
FuzzerInjectionPoint(48);
                const v36 = {

                    m(a34, a35) {
FuzzerInjectionPoint(50);
                        return f31;
FuzzerInjectionPoint(51);
                    },

                };
FuzzerInjectionPoint(53);
            }
FuzzerInjectionPoint(54);
            const v37 = a8.constructor;
FuzzerInjectionPoint(55);
            try { v37(); } catch (e) {}
FuzzerInjectionPoint(56);
            a8.e = a8;
FuzzerInjectionPoint(57);
            return 0.0;
FuzzerInjectionPoint(58);
            function f40() {
FuzzerInjectionPoint(59);
                return f40;
FuzzerInjectionPoint(60);
            }
FuzzerInjectionPoint(61);
        },

    };
FuzzerInjectionPoint(63);
    try { v41.p(v41, Set, f2, v41, v6); } catch (e) {}
FuzzerInjectionPoint(64);
    let v43;
FuzzerInjectionPoint(65);
    try { v43 = v41.p(f2); } catch (e) {}
FuzzerInjectionPoint(66);
    try { v43.valueOf(); } catch (e) {}
FuzzerInjectionPoint(67);
    const v46 = v41["p"]("p");
FuzzerInjectionPoint(68);
    try { v46.valueOf(); } catch (e) {}
FuzzerInjectionPoint(69);
    let v48;
FuzzerInjectionPoint(70);
    try { v48 = v46.valueOf(); } catch (e) {}
FuzzerInjectionPoint(71);
    v48 / v48;
FuzzerInjectionPoint(72);
    const v51 = {

        get f() {
FuzzerInjectionPoint(74);
        },

    };
FuzzerInjectionPoint(76);
    return f2;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
const v52 = f2();
FuzzerInjectionPoint(79);
v52();
FuzzerInjectionPoint(80);
const v54 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(81);
function f55(a56, a57) {
FuzzerInjectionPoint(82);
    %OptimizeFunctionOnNextCall(v52);
FuzzerInjectionPoint(83);
    v52();
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
v54.toString = f55;
FuzzerInjectionPoint(86);
class C59 extends Set {

    [v54] = v54;

}