
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v29 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            const v10 = Symbol.iterator;
FuzzerInjectionPoint(7);
            const v13 = {

                [v10]() {
FuzzerInjectionPoint(9);
                    return {};
FuzzerInjectionPoint(10);
                },

            };
FuzzerInjectionPoint(12);
            class C14 {

                static {
FuzzerInjectionPoint(14);
                    function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(15);
                        a19.b = a19;
FuzzerInjectionPoint(16);
                        try {
FuzzerInjectionPoint(17);
                            [] = a19;
FuzzerInjectionPoint(18);
                            const v21 = f16();
FuzzerInjectionPoint(19);
                            v21 ? v21 : Symbol;
FuzzerInjectionPoint(20);
                        } catch(e23) {
FuzzerInjectionPoint(21);
                        }
FuzzerInjectionPoint(22);
                        const v24 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(23);
                        for (let v25 = 0; v25 < 10; v25++) {
FuzzerInjectionPoint(24);
                            [v24[v25]];
FuzzerInjectionPoint(25);
                        }
FuzzerInjectionPoint(26);
                        return f16;
FuzzerInjectionPoint(27);
                    }
FuzzerInjectionPoint(28);
                    f16(13n, 256n, v13);
FuzzerInjectionPoint(29);
                }

            }
FuzzerInjectionPoint(31);
            return v3;
FuzzerInjectionPoint(32);
        },

    };
FuzzerInjectionPoint(34);
    v29.p(v29, v3, v29);
FuzzerInjectionPoint(35);
    return f2;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v31 = f2();
FuzzerInjectionPoint(38);
f2();
FuzzerInjectionPoint(39);
const v33 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(40);
function f34(a35, a36) {
FuzzerInjectionPoint(41);
    %OptimizeFunctionOnNextCall(v31);
FuzzerInjectionPoint(42);
    v31();
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
v33.toString = f34;
FuzzerInjectionPoint(45);
class C38 extends Set {

    [v33] = v33;

}