
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (Date) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f8(a9) {
FuzzerInjectionPoint(4);
            function f10(a11) {
FuzzerInjectionPoint(5);
                return a6;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            Object.defineProperty(Symbol, Symbol.toPrimitive, { configurable: true, value: Symbol });
FuzzerInjectionPoint(8);
            const v14 = Symbol.unscopables;
FuzzerInjectionPoint(9);
            function f16() {
FuzzerInjectionPoint(10);
                try { BigInt.asIntN(16, BigInt); } catch (e) {}
FuzzerInjectionPoint(11);
                return f16;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f16();
FuzzerInjectionPoint(14);
            v14.description;
FuzzerInjectionPoint(15);
            const v21 = [1.34385512559144e+308,0.3542602326917308,-2.220446049250313e-16,-1000000000.0,-1000000.0,NaN,-1.414092136432923e+307,-8.628707824734406,Infinity];
FuzzerInjectionPoint(16);
            class C22 {

                constructor(a24, a25, a26, a27) {
FuzzerInjectionPoint(18);
                    return v21;
FuzzerInjectionPoint(19);
                }

            }
FuzzerInjectionPoint(21);
            let v28 = Infinity;
FuzzerInjectionPoint(22);
            function f29() {
FuzzerInjectionPoint(23);
                const v38 = {

                    p(a31, a32) {
FuzzerInjectionPoint(25);
                        function F33() {
FuzzerInjectionPoint(26);
                            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
                        }
FuzzerInjectionPoint(28);
                        for (let v35 = 0; v35 < 5; v35++) {
FuzzerInjectionPoint(29);
                            try { F33(); } catch (e) {}
FuzzerInjectionPoint(30);
                            let v37 = new WebAssembly.Global({ value: "i32", mutable: true }, 0);
FuzzerInjectionPoint(31);
                            ({"g":v28,...v37} = F33);
FuzzerInjectionPoint(32);
                        }
FuzzerInjectionPoint(33);
                        return F33;
FuzzerInjectionPoint(34);
                    },

                };
FuzzerInjectionPoint(36);
                v38["p"]();
FuzzerInjectionPoint(37);
                return f29;
FuzzerInjectionPoint(38);
            }
FuzzerInjectionPoint(39);
            f29();
FuzzerInjectionPoint(40);
            Symbol.for(a5);
FuzzerInjectionPoint(41);
            Symbol[Symbol.toPrimitive] = f10;
FuzzerInjectionPoint(42);
            Symbol.description;
FuzzerInjectionPoint(43);
            Symbol.for(v28).description;
FuzzerInjectionPoint(44);
            Symbol(a9);
FuzzerInjectionPoint(45);
            %PrepareFunctionForOptimization(Symbol);
FuzzerInjectionPoint(46);
            %OptimizeMaglevOnNextCall(Symbol);
FuzzerInjectionPoint(47);
            const v49 = {

                [Symbol]() {
FuzzerInjectionPoint(49);
                },

            };
FuzzerInjectionPoint(51);
            return a6;
FuzzerInjectionPoint(52);
        }
FuzzerInjectionPoint(53);
        f8();
FuzzerInjectionPoint(54);
        const v51 = f8();
FuzzerInjectionPoint(55);
        f8(4.0);
FuzzerInjectionPoint(56);
        try { prototype(); } catch (e) {}
FuzzerInjectionPoint(57);
        for (const v55 in 4.0) {
FuzzerInjectionPoint(58);
        }
FuzzerInjectionPoint(59);
        class C56 {

            constructor(a58, a59) {
FuzzerInjectionPoint(61);
                try {
FuzzerInjectionPoint(62);
                    super.asIntN();
FuzzerInjectionPoint(63);
                } catch(e61) {
FuzzerInjectionPoint(64);
                }
FuzzerInjectionPoint(65);
            }

        }
FuzzerInjectionPoint(67);
        new C56(Date, v51);
FuzzerInjectionPoint(68);
        BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(69);
        a5 | a5;
FuzzerInjectionPoint(70);
        a5 - a5;
FuzzerInjectionPoint(71);
        function f65() {
FuzzerInjectionPoint(72);
            const v67 = new ArrayBuffer();
FuzzerInjectionPoint(73);
            const v68 = new DataView(v67);
FuzzerInjectionPoint(74);
            try { v68.getInt32(); } catch (e) {}
FuzzerInjectionPoint(75);
            const v70 = {};
FuzzerInjectionPoint(76);
            return v67;
FuzzerInjectionPoint(77);
        }
FuzzerInjectionPoint(78);
        f65();
FuzzerInjectionPoint(79);
        f65();
FuzzerInjectionPoint(80);
        f65();
FuzzerInjectionPoint(81);
        class C74 {

        }
FuzzerInjectionPoint(83);
        return Date;
FuzzerInjectionPoint(84);
    }
FuzzerInjectionPoint(85);
    f4(4.0, prototype, prototype);
FuzzerInjectionPoint(86);
    f4();
FuzzerInjectionPoint(87);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(88);
    f4();
FuzzerInjectionPoint(89);
}