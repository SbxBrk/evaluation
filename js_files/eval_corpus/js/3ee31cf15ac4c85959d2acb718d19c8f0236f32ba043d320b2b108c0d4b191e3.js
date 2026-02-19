
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v21 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            function f11(a12, a13) {
FuzzerInjectionPoint(7);
                a12[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(8);
                const v19 = {

                    [a12]: a12,

                    d: WeakSet,

                    [WeakSet]: a13,

                    h: "Dpc",

                    p(a17, a18) {
FuzzerInjectionPoint(14);
                        return a12;
FuzzerInjectionPoint(15);
                    },

                    b: "undefined",

                    e: 5,

                    [a13]: WeakSet,

                };
FuzzerInjectionPoint(20);
                return a12;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            f11(f11);
FuzzerInjectionPoint(23);
            return "Dpc";
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v21.p(v1);
FuzzerInjectionPoint(27);
    return f2;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v23 = f2();
FuzzerInjectionPoint(30);
f2();
FuzzerInjectionPoint(31);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(32);
function f26(a27, a28) {
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(34);
    v23();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
v25.toString = f26;
FuzzerInjectionPoint(37);
class C30 extends Set {

    [v25] = v25;

}