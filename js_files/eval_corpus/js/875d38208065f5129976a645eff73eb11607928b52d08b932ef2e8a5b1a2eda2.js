
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Set();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    let [v5] = v3;
FuzzerInjectionPoint(4);
    const v43 = {

        p(a7, a8) {
FuzzerInjectionPoint(6);
            const v12 = Symbol.iterator;
FuzzerInjectionPoint(7);
            try { v5(13n, "bigint"); } catch (e) {}
FuzzerInjectionPoint(8);
            try {
FuzzerInjectionPoint(9);
                super.entries(65536n);
FuzzerInjectionPoint(10);
            } catch(e15) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v18 = {

                [v12]() {
FuzzerInjectionPoint(14);
                    return {};
FuzzerInjectionPoint(15);
                },

            };
FuzzerInjectionPoint(17);
            class C19 {

                static {
FuzzerInjectionPoint(19);
                    function f21(a22, a23, a24, a25) {
FuzzerInjectionPoint(20);
                        a24.b = a24;
FuzzerInjectionPoint(21);
                        try {
FuzzerInjectionPoint(22);
                            [] = a24;
FuzzerInjectionPoint(23);
                            const v26 = f21();
FuzzerInjectionPoint(24);
                            v26 ? v26 : Symbol;
FuzzerInjectionPoint(25);
                        } catch(e28) {
FuzzerInjectionPoint(26);
                        }
FuzzerInjectionPoint(27);
                        const v29 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(28);
                        for (let v30 = 0; v30 < 5; v30++) {
FuzzerInjectionPoint(29);
                            v29[v30];
FuzzerInjectionPoint(30);
                        }
FuzzerInjectionPoint(31);
                        return a25;
FuzzerInjectionPoint(32);
                    }
FuzzerInjectionPoint(33);
                    f21(13n, 256n, v18);
FuzzerInjectionPoint(34);
                }

            }
FuzzerInjectionPoint(36);
            class C34 {

            }
FuzzerInjectionPoint(38);
            class C35 extends C34 {

            }
FuzzerInjectionPoint(40);
            function f37() {
FuzzerInjectionPoint(41);
                -4.0 > (BigInt64Array / C35);
FuzzerInjectionPoint(42);
                return this;
FuzzerInjectionPoint(43);
            }
FuzzerInjectionPoint(44);
            f37();
FuzzerInjectionPoint(45);
            f37();
FuzzerInjectionPoint(46);
            f37();
FuzzerInjectionPoint(47);
            return v5;
FuzzerInjectionPoint(48);
        },

    };
FuzzerInjectionPoint(50);
    v43.p(v43, v5, v43, v5, 65536n);
FuzzerInjectionPoint(51);
    return f4;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
const v45 = f4();
FuzzerInjectionPoint(54);
f4();
FuzzerInjectionPoint(55);
const v47 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(56);
function f48(a49, a50) {
FuzzerInjectionPoint(57);
    %OptimizeFunctionOnNextCall(v45);
FuzzerInjectionPoint(58);
    v45();
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
v47.toString = f48;
FuzzerInjectionPoint(61);
class C52 extends Set {

    [v47] = v47;

}