
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v21 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const v6 = Symbol.iterator;
FuzzerInjectionPoint(5);
            const v19 = {

                [v6]() {
FuzzerInjectionPoint(7);
                    ("-65535").substring([128,541645421,36996,-1024,-1024,64,9007199254740991,-1073741824,-1,1073741824]);
FuzzerInjectionPoint(8);
                    function f11(a12, a13, a14) {
FuzzerInjectionPoint(9);
                        this.console.trace();
FuzzerInjectionPoint(10);
                        return v6;
FuzzerInjectionPoint(11);
                    }
FuzzerInjectionPoint(12);
                    f11();
FuzzerInjectionPoint(13);
                },

            };
FuzzerInjectionPoint(15);
            try {
FuzzerInjectionPoint(16);
                [] = v19;
FuzzerInjectionPoint(17);
            } catch(e20) {
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            return v19;
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    v21.p();
FuzzerInjectionPoint(23);
    return f1;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v23 = f1();
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(28);
function f26(a27, a28) {
FuzzerInjectionPoint(29);
    %OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(30);
    v23();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
v25.toString = f26;
FuzzerInjectionPoint(33);
class C30 extends Set {

    [v25] = v25;

}