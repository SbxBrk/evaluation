
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v12 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const v6 = Symbol.iterator;
FuzzerInjectionPoint(5);
            const v10 = {

                [v6]() {
FuzzerInjectionPoint(7);
                    Math.asin(Math);
FuzzerInjectionPoint(8);
                },

            };
FuzzerInjectionPoint(10);
            try {
FuzzerInjectionPoint(11);
                [] = v10;
FuzzerInjectionPoint(12);
            } catch(e11) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            return v10;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    v12.p();
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v14 = f1();
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
const v16 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f17(a18, a19) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(25);
    v14();
FuzzerInjectionPoint(26);
    return a19;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
v16.toString = f17;
FuzzerInjectionPoint(29);
class C21 extends Set {

    [v16] = v16;

}