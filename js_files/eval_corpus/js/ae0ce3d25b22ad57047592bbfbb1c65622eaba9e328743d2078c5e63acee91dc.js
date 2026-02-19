
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [9007199254740991n,9007199254740991n,1607176029n,256n];
FuzzerInjectionPoint(2);
const v4 = [256n,v3,9007199254740991n];
FuzzerInjectionPoint(3);
function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
    function f10() {
FuzzerInjectionPoint(5);
        Math.acos();
FuzzerInjectionPoint(6);
        const v14 = /(?:ab)?/mdvgy;
FuzzerInjectionPoint(7);
        v14.h = v14;
FuzzerInjectionPoint(8);
        const v15 = /(bW)/uds;
FuzzerInjectionPoint(9);
        const v16 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(10);
        function F17(a19) {
FuzzerInjectionPoint(11);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
            delete this[v16];
FuzzerInjectionPoint(13);
            this.h = v14;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        new F17(v15);
FuzzerInjectionPoint(16);
        new F17(v15);
FuzzerInjectionPoint(17);
        class C23 {

            static p(a25, a26) {
FuzzerInjectionPoint(19);
            }

            static n(a28, a29) {
FuzzerInjectionPoint(21);
                class C30 extends F17 {

                }
FuzzerInjectionPoint(23);
            }

        }
FuzzerInjectionPoint(25);
        try { C23(); } catch (e) {}
FuzzerInjectionPoint(26);
        const v36 = {

            get g() {
FuzzerInjectionPoint(28);
                const t0 = {};
FuzzerInjectionPoint(29);
                t0.h = C23;
FuzzerInjectionPoint(30);
                const t2 = {};
FuzzerInjectionPoint(31);
                t2.h = C23;
FuzzerInjectionPoint(32);
                const v35 = {};
FuzzerInjectionPoint(33);
                v35.c = this;
FuzzerInjectionPoint(34);
                v35.b = this;
FuzzerInjectionPoint(35);
            },

        };
FuzzerInjectionPoint(37);
        function f38(a39) {
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        (f38 || 23588) ** -4294967295;
FuzzerInjectionPoint(40);
        function f44(a45) {
FuzzerInjectionPoint(41);
            const v47 = new BigInt64Array();
FuzzerInjectionPoint(42);
            const v48 = v47[7];
FuzzerInjectionPoint(43);
            v48 ?? v48;
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
        f44();
FuzzerInjectionPoint(46);
        f44();
FuzzerInjectionPoint(47);
        return f10;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    f10();
FuzzerInjectionPoint(50);
    f10();
FuzzerInjectionPoint(51);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(52);
    return {};
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
f5(v4);
FuzzerInjectionPoint(55);
f5(v4, 9007199254740991n, v4, 256n);
FuzzerInjectionPoint(56);
f5(v3, 1607176029n, v3, 256n);
FuzzerInjectionPoint(57);
new WeakMap();
FuzzerInjectionPoint(58);
/ab\b\d\bcd/mvsgi;