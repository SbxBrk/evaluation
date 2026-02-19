
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f1 {

    static {
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            this.o(f1, this, C2, this, C2);
FuzzerInjectionPoint(8);
        } catch(e5) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        function f6() {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        class C10 {

            static toString(a12) {
FuzzerInjectionPoint(14);
                const v13 = super.c;
FuzzerInjectionPoint(15);
                function F14(a16, a17) {
FuzzerInjectionPoint(16);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                const v18 = F14(v13, this);
FuzzerInjectionPoint(19);
                const v19 = /gpy7QS?/udgiy;
FuzzerInjectionPoint(20);
                const v20 = [5.0,1.086302118340775e+308,-4.0,1000000000.0,NaN,-8.028061503276937e+307];
FuzzerInjectionPoint(21);
                let v21;
FuzzerInjectionPoint(22);
                try { v21 = v20.flat(); } catch (e) {}
FuzzerInjectionPoint(23);
                this.trimEnd(this, v21, v19, v18);
FuzzerInjectionPoint(24);
            }

            static #a;

            static [8015] = 6;

            d;

        }
FuzzerInjectionPoint(29);
        const v23 = new C10();
FuzzerInjectionPoint(30);
        const v24 = new C10();
FuzzerInjectionPoint(31);
        let v25 = new C10();
FuzzerInjectionPoint(32);
        class C27 extends C10 {

            constructor(a29, a30, a31, a32) {
FuzzerInjectionPoint(34);
                super();
FuzzerInjectionPoint(35);
                let v33;
FuzzerInjectionPoint(36);
                try { v33 = a29(C27); } catch (e) {}
FuzzerInjectionPoint(37);
                const v34 = %WasmArray();
FuzzerInjectionPoint(38);
                function F35(a37, a38, a39, a40) {
FuzzerInjectionPoint(39);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
                }
FuzzerInjectionPoint(41);
                new F35(6, a32, this, v25);
FuzzerInjectionPoint(42);
                new F35(2, C27, this, C27);
FuzzerInjectionPoint(43);
                try {
FuzzerInjectionPoint(44);
                const t0 = 6;
FuzzerInjectionPoint(45);
                t0();
FuzzerInjectionPoint(46);
                } catch (e) {}
FuzzerInjectionPoint(47);
                const v44 = delete C27[v33];
FuzzerInjectionPoint(48);
                Date();
FuzzerInjectionPoint(49);
                try { v44.throw_no_fallback(f6); } catch (e) {}
FuzzerInjectionPoint(50);
                function f49() {
FuzzerInjectionPoint(51);
                    return Float32Array;
FuzzerInjectionPoint(52);
                }
FuzzerInjectionPoint(53);
                Object.defineProperty(this, "g", { configurable: true, enumerable: true, set: f6 });
FuzzerInjectionPoint(54);
            }

            c;

            [v24] = f6;

            set e(a51) {
FuzzerInjectionPoint(58);
            }

            static b;

        }
FuzzerInjectionPoint(61);
        const v52 = new C27(8015, v25, C10, v23);
FuzzerInjectionPoint(62);
        new C27(8015, -9223372036854775807n, v52, v23);
FuzzerInjectionPoint(63);
        const v54 = [65535,-506594233,7,0,1484558058,-865541342];
FuzzerInjectionPoint(64);
        [268435441,536870887,0];
FuzzerInjectionPoint(65);
        [-1923873413,193001196,12,2,536870889,10];
FuzzerInjectionPoint(66);
        class C57 {

            static e;

            set h(a59) {
FuzzerInjectionPoint(69);
                C57.toString = a59;
FuzzerInjectionPoint(70);
                C57();
FuzzerInjectionPoint(71);
                Uint8Array();
FuzzerInjectionPoint(72);
                BigInt64Array();
FuzzerInjectionPoint(73);
            }

        }
FuzzerInjectionPoint(75);
        const v65 = new C57();
FuzzerInjectionPoint(76);
        new C57();
FuzzerInjectionPoint(77);
        const v67 = f6();
FuzzerInjectionPoint(78);
        const v68 = %WasmStruct();
FuzzerInjectionPoint(79);
        v25 += v23;
FuzzerInjectionPoint(80);
        const v69 = [11648,65535,65536,60300,16,-2,-56311];
FuzzerInjectionPoint(81);
        [9223372036854775807,9007199254740991];
FuzzerInjectionPoint(82);
        const v71 = [16764,-2147483649,-9223372036854775808,1024,9748,536870887,-1919162870];
FuzzerInjectionPoint(83);
        const v72 = [7,1073741823,9223372036854775807,-11,4294967297,54762];
FuzzerInjectionPoint(84);
        const v73 = [9007199254740990,65536,-1912040811,536870888,-2526,2147483648,490691471,-11,333307350,-1262076378];
FuzzerInjectionPoint(85);
        function f74() {
FuzzerInjectionPoint(86);
            const v76 = {

                get cause() {
FuzzerInjectionPoint(88);
                    return f74;
FuzzerInjectionPoint(89);
                },

            };
FuzzerInjectionPoint(91);
            return f74;
FuzzerInjectionPoint(92);
        }
FuzzerInjectionPoint(93);
        [1020978082,1185749877,1073741824,-46057,-9223372036854775807,4,1073741824,1268,443388003,1885777381];
FuzzerInjectionPoint(94);
        Object.defineProperty(v69, v71, { writable: true, configurable: true, enumerable: true, value: v71 });
FuzzerInjectionPoint(95);
        const v78 = [v73,v72,-9223372036854775807n,v52,v72];
FuzzerInjectionPoint(96);
        [v65,v25,v78,v73,v54];
FuzzerInjectionPoint(97);
        function F83(a85, a86) {
FuzzerInjectionPoint(98);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(99);
        }
FuzzerInjectionPoint(100);
        const v87 = new F83(1e-15, 127n);
FuzzerInjectionPoint(101);
        try { v87.constructor(v87, -1938273451n); } catch (e) {}
FuzzerInjectionPoint(102);
        v87.trimEnd = -1938273451n;
FuzzerInjectionPoint(103);
        [v54,v24,v78,v67];
FuzzerInjectionPoint(104);
        -(v24 ^ C57);
FuzzerInjectionPoint(105);
        Math.fround();
FuzzerInjectionPoint(106);
        Date().constructor;
FuzzerInjectionPoint(107);
        const v97 = (a98, a99, a100) => {
FuzzerInjectionPoint(108);
            a100--;
FuzzerInjectionPoint(109);
            class C103 {

                [536870889] = 536870889;

            }
FuzzerInjectionPoint(112);
            const v104 = new C103();
FuzzerInjectionPoint(113);
            function f105(a106, a107) {
FuzzerInjectionPoint(114);
                const v108 = { [C103]: a106 };
FuzzerInjectionPoint(115);
            }
FuzzerInjectionPoint(116);
            f105(v104);
FuzzerInjectionPoint(117);
            f105(C103);
FuzzerInjectionPoint(118);
            return Uint8ClampedArray;
FuzzerInjectionPoint(119);
        };
FuzzerInjectionPoint(120);
        function F111() {
FuzzerInjectionPoint(121);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(122);
        }
FuzzerInjectionPoint(123);
        let v113 = 0;
FuzzerInjectionPoint(124);
        do {
FuzzerInjectionPoint(125);
            v113++;
FuzzerInjectionPoint(126);
        } while (v113 < 5)
FuzzerInjectionPoint(127);
    }

}