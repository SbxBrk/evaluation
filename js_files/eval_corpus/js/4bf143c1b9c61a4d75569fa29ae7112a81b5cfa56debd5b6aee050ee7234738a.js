
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    for (let v5 = 0; v5 < 10; v5++) {
FuzzerInjectionPoint(5);
        async function* f6(a7, a8) {
FuzzerInjectionPoint(6);
            return f6;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f9() {
FuzzerInjectionPoint(9);
            for (let [i13, i14] = (() => {
FuzzerInjectionPoint(10);
                    4294967296 - 4294967296;
FuzzerInjectionPoint(11);
                    return [0, 4294967296];
FuzzerInjectionPoint(12);
                })();

                (() => {
FuzzerInjectionPoint(14);
                    const v15 = i13 !== i13;
FuzzerInjectionPoint(15);
                    v15 && v15;
FuzzerInjectionPoint(16);
                    return i13;
FuzzerInjectionPoint(17);
                })();

                ) {
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f9();
FuzzerInjectionPoint(22);
        f9();
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    a3[16] = a3;
FuzzerInjectionPoint(25);
    const v25 = {

        a: a4,

        set e(a24) {
FuzzerInjectionPoint(28);
            super[C1] = BigInt64Array;
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f2(C1);
FuzzerInjectionPoint(33);
class C27 {

    constructor(a29, a30) {
FuzzerInjectionPoint(35);
        f2(this);
FuzzerInjectionPoint(36);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(37);
        f2(this);
FuzzerInjectionPoint(38);
    }

}
FuzzerInjectionPoint(40);
new C27();