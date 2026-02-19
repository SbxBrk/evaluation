
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return 42126;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 extends f0 {

    static set f(a8) {
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    const v15 = {

        p(a11, a12) {
FuzzerInjectionPoint(11);
            class C14 {

                #c = -7462;

            }
FuzzerInjectionPoint(14);
            return f9;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    const v17 = v15["p"]();
FuzzerInjectionPoint(18);
    function F18() {
FuzzerInjectionPoint(19);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    class C20 {

        static #valueOf(a22, a23) {
FuzzerInjectionPoint(23);
        }

        constructor(a25, a26) {
FuzzerInjectionPoint(25);
            try {
FuzzerInjectionPoint(26);
                F18.#valueOf();
FuzzerInjectionPoint(27);
            } catch(e28) {
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
        }

    }
FuzzerInjectionPoint(31);
    const v29 = new C20("p", "p");
FuzzerInjectionPoint(32);
    v29?.constructor;
FuzzerInjectionPoint(33);
    v17 != v17;
FuzzerInjectionPoint(34);
    return f9;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v32 = f9();
FuzzerInjectionPoint(37);
const v34 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(38);
function f35(a36, a37) {
FuzzerInjectionPoint(39);
    %OptimizeFunctionOnNextCall(v32);
FuzzerInjectionPoint(40);
    v32();
FuzzerInjectionPoint(41);
    return a36;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
v34.toString = f35;
FuzzerInjectionPoint(44);
const v41 = new Proxy(C6, { get: f9 });
FuzzerInjectionPoint(45);
v41.f(v41, Set, C6);
FuzzerInjectionPoint(46);
class C44 extends Set {

    [v34] = v34;

}