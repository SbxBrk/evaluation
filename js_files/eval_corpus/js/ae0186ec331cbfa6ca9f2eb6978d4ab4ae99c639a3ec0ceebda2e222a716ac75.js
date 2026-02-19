
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-6,-14,-2107806146,-65535];
FuzzerInjectionPoint(2);
[17747,3,536870887,4,-2,-753664266,-65535];
FuzzerInjectionPoint(3);
[129,-1108562393,-1392522178,822575715,-751710827,127,31470,8];
FuzzerInjectionPoint(4);
try { WeakSet.call(WeakSet); } catch (e) {}
FuzzerInjectionPoint(5);
new WeakSet();
FuzzerInjectionPoint(6);
3648 === 3648;
FuzzerInjectionPoint(7);
try { Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(8);
Uint8ClampedArray.toString();
FuzzerInjectionPoint(9);
15 * 15;
FuzzerInjectionPoint(10);
Int8Array ^ Int8Array;
FuzzerInjectionPoint(11);
Float64Array.h = Float64Array;
FuzzerInjectionPoint(12);
BigInt64Array.g = BigInt64Array;
FuzzerInjectionPoint(13);
const v23 = `
FuzzerInjectionPoint(14);
    function f24(a25, a26, a27) {
FuzzerInjectionPoint(15);
        "ius" < "ius";
FuzzerInjectionPoint(16);
        let v30 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(17);
        function f31() {
FuzzerInjectionPoint(18);
            v30--;
FuzzerInjectionPoint(19);
            const v34 = Symbol.toPrimitive;
FuzzerInjectionPoint(20);
            const v42 = {

                m(a36, a37, a38) {
FuzzerInjectionPoint(22);
                    function f39() {
FuzzerInjectionPoint(23);
                        return v34;
FuzzerInjectionPoint(24);
                    }
FuzzerInjectionPoint(25);
                    function f40(a41) {
FuzzerInjectionPoint(26);
                        return Int16Array;
FuzzerInjectionPoint(27);
                    }
FuzzerInjectionPoint(28);
                    Object.defineProperty(v34, "g", { enumerable: true, get: f39, set: f40 });
FuzzerInjectionPoint(29);
                    return f24;
FuzzerInjectionPoint(30);
                },

                g: a25,

            };
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        class C43 {

            static {
FuzzerInjectionPoint(36);
            }

        }
FuzzerInjectionPoint(38);
        for (const v45 of "function") {
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        class C46 {

        }
FuzzerInjectionPoint(42);
        function F47(a49) {
FuzzerInjectionPoint(43);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    const v50 = {};
FuzzerInjectionPoint(47);
`;
FuzzerInjectionPoint(48);
v23.padEnd(2.2250738585072014e-308);
FuzzerInjectionPoint(49);
eval(v23);
FuzzerInjectionPoint(50);
function f54() {
FuzzerInjectionPoint(51);
    function f55() {
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    Infinity / Infinity;
FuzzerInjectionPoint(54);
    function f59(a60) {
FuzzerInjectionPoint(55);
        a60--;
FuzzerInjectionPoint(56);
        const v62 = a60 % a60;
FuzzerInjectionPoint(57);
        v62 - v62;
FuzzerInjectionPoint(58);
        const v64 = { __proto__: f55, b: a60 };
FuzzerInjectionPoint(59);
        return f55;
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    f59.e = f59;
FuzzerInjectionPoint(62);
    f59(0.0);
FuzzerInjectionPoint(63);
    f59(Infinity);
FuzzerInjectionPoint(64);
    return f54;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
f54();
FuzzerInjectionPoint(67);
const v68 = f54();
FuzzerInjectionPoint(68);
try { v68(); } catch (e) {}
FuzzerInjectionPoint(69);
const v70 = f54();
FuzzerInjectionPoint(70);
v70.arguments = v70;
FuzzerInjectionPoint(71);
%OptimizeMaglevOnNextCall(v68);
FuzzerInjectionPoint(72);
const v71 = v70();
FuzzerInjectionPoint(73);
v71.arguments = v71;