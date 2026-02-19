
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static o(a5) {
FuzzerInjectionPoint(3);
        const v7 = Symbol.iterator;
FuzzerInjectionPoint(4);
        const v16 = {

            [v7]() {
FuzzerInjectionPoint(6);
                let v9 = 10;
FuzzerInjectionPoint(7);
                const v15 = {

                    next() {
FuzzerInjectionPoint(9);
                        v9--;
FuzzerInjectionPoint(10);
                        const v13 = v9 == 0;
FuzzerInjectionPoint(11);
                        return { done: v13, value: v9 };
FuzzerInjectionPoint(12);
                    },

                };
FuzzerInjectionPoint(14);
                return v15;
FuzzerInjectionPoint(15);
            },

        };
FuzzerInjectionPoint(17);
        a5?.[this];
FuzzerInjectionPoint(18);
        Math.cosh(a5);
FuzzerInjectionPoint(19);
        -a5;
FuzzerInjectionPoint(20);
        return Math.max(a5);
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
const v24 = new C3();
FuzzerInjectionPoint(24);
const v25 = v24?.constructor;
FuzzerInjectionPoint(25);
try { new v25(); } catch (e) {}
FuzzerInjectionPoint(26);
const v27 = new C3();
FuzzerInjectionPoint(27);
const v28 = v27?.__defineGetter__;
FuzzerInjectionPoint(28);
try { new v28(-1955239762, -1955239762); } catch (e) {}
FuzzerInjectionPoint(29);
const v30 = new C3();
FuzzerInjectionPoint(30);
const v31 = v30?.__defineSetter__;
FuzzerInjectionPoint(31);
try { new v31(-1955239762, -1955239762); } catch (e) {}
FuzzerInjectionPoint(32);
const v36 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(33);
for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(34);
    -9;
FuzzerInjectionPoint(35);
    const v40 = 0 < 9;
FuzzerInjectionPoint(36);
    const v41 = v36.toSpliced();
FuzzerInjectionPoint(37);
    try { v41.concat(v40); } catch (e) {}
FuzzerInjectionPoint(38);
    function F43(a45, a46, a47) {
FuzzerInjectionPoint(39);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
        switch (v40) {

            default:
FuzzerInjectionPoint(42);
                %VerifyType(-891846793);
FuzzerInjectionPoint(43);
                break;
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
        this.c = v41;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
function f48() {
FuzzerInjectionPoint(49);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(50);
    class C51 extends Set {

        g = v27;

        static d;

    }
FuzzerInjectionPoint(54);
    function f52(a53) {
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    function f54(a55) {
FuzzerInjectionPoint(57);
        a55 ?? a55;
FuzzerInjectionPoint(58);
        function f57() {
FuzzerInjectionPoint(59);
        }
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    f52();
FuzzerInjectionPoint(62);
}