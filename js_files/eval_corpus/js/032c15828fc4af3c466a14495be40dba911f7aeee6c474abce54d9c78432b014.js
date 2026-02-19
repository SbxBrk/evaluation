
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    b = 3845;

}
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    const v16 = {

        p(a10, a11) {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                C4.p();
FuzzerInjectionPoint(9);
            } catch(e13) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            a11--;
FuzzerInjectionPoint(12);
            this.d = this;
FuzzerInjectionPoint(13);
            let v15 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(14);
            return v15;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    try { v16.p(v16, v16); } catch (e) {}
FuzzerInjectionPoint(18);
    const t17 = "p";
FuzzerInjectionPoint(19);
    t17[0] = "p";
FuzzerInjectionPoint(20);
    let v19 = v16["p"]();
FuzzerInjectionPoint(21);
    v19--;
FuzzerInjectionPoint(22);
    try { v19(); } catch (e) {}
FuzzerInjectionPoint(23);
    try { v19(); } catch (e) {}
FuzzerInjectionPoint(24);
    const v23 = { 268435440: v16, ..."X5Y" };
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v24 = f8();
FuzzerInjectionPoint(27);
function f25(a26, a27) {
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(v24);
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
new Uint16Array();
FuzzerInjectionPoint(31);
Symbol.toStringTag;
FuzzerInjectionPoint(32);
new Uint32Array(1343);
FuzzerInjectionPoint(33);
function f39(a40) {
FuzzerInjectionPoint(34);
    const v42 = ("-5").toLowerCase();
FuzzerInjectionPoint(35);
    v42[0] = v42;
FuzzerInjectionPoint(36);
    class C43 {

        static n(a45, a46) {
FuzzerInjectionPoint(38);
            this.prototype = this;
FuzzerInjectionPoint(39);
        }

    }
FuzzerInjectionPoint(41);
    C43.n(a40);
FuzzerInjectionPoint(42);
    return C43;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
new BigInt64Array(54);
FuzzerInjectionPoint(45);
new Uint8ClampedArray(3513);
FuzzerInjectionPoint(46);
function f53() {
FuzzerInjectionPoint(47);
    const v54 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(48);
    for (let v55 = 0; v55 < 5; v55++) {
FuzzerInjectionPoint(49);
        v55 & v55;
FuzzerInjectionPoint(50);
        const v57 = v54[v55];
FuzzerInjectionPoint(51);
        const v58 = v57 != v57;
FuzzerInjectionPoint(52);
        v58 || v58;
FuzzerInjectionPoint(53);
        function F60() {
FuzzerInjectionPoint(54);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(55);
        }
FuzzerInjectionPoint(56);
        function f64() {
FuzzerInjectionPoint(57);
            class C65 {

                static {
FuzzerInjectionPoint(59);
                    eval();
FuzzerInjectionPoint(60);
                }

            }
FuzzerInjectionPoint(62);
            typeof f64;
FuzzerInjectionPoint(63);
            function f71() {
FuzzerInjectionPoint(64);
                return 9;
FuzzerInjectionPoint(65);
            }
FuzzerInjectionPoint(66);
            class C74 extends f71 {

            }
FuzzerInjectionPoint(68);
        }
FuzzerInjectionPoint(69);
        function f75() {
FuzzerInjectionPoint(70);
            return v54;
FuzzerInjectionPoint(71);
        }
FuzzerInjectionPoint(72);
        Symbol.for(Symbol);
FuzzerInjectionPoint(73);
        const v78 = new F60();
FuzzerInjectionPoint(74);
        Symbol.description;
FuzzerInjectionPoint(75);
        Symbol.for();
FuzzerInjectionPoint(76);
        class C81 {

            g;

            static #c;

            constructor(a83, a84, a85, a86) {
FuzzerInjectionPoint(80);
                f64(new.target, "X5Y", "X5Y");
FuzzerInjectionPoint(81);
            }

        }
FuzzerInjectionPoint(83);
        const v92 = new C81(v78);
FuzzerInjectionPoint(84);
        const v93 = v92?.constructor;
FuzzerInjectionPoint(85);
        try { v93(Symbol); } catch (e) {}
FuzzerInjectionPoint(86);
        const v95 = new C81(F60);
FuzzerInjectionPoint(87);
        function f96(a97, a98) {
FuzzerInjectionPoint(88);
            a97.constructor;
FuzzerInjectionPoint(89);
            return {};
FuzzerInjectionPoint(90);
        }
FuzzerInjectionPoint(91);
        f96(v95);
FuzzerInjectionPoint(92);
        const v102 = {};
FuzzerInjectionPoint(93);
        class C107 {

        }
FuzzerInjectionPoint(95);
        new C107();
FuzzerInjectionPoint(96);
        function f109(a110, a111) {
FuzzerInjectionPoint(97);
            a111[16];
FuzzerInjectionPoint(98);
            const v113 = {};
FuzzerInjectionPoint(99);
            v113.h = v113;
FuzzerInjectionPoint(100);
        }
FuzzerInjectionPoint(101);
        const v114 = new Uint8Array(16);
FuzzerInjectionPoint(102);
        v114.lastIndexOf(1968574021);
FuzzerInjectionPoint(103);
    }
FuzzerInjectionPoint(104);
    return f53;
FuzzerInjectionPoint(105);
}
FuzzerInjectionPoint(106);
f53();
FuzzerInjectionPoint(107);
f53();
FuzzerInjectionPoint(108);
%OptimizeMaglevOnNextCall(f53);
FuzzerInjectionPoint(109);
f53();