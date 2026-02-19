
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("10").padEnd("g");
FuzzerInjectionPoint(2);
const v6 = ["10",true,"g"];
FuzzerInjectionPoint(3);
v6.slice(v6, "symbol");
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f10();
FuzzerInjectionPoint(7);
f10();
FuzzerInjectionPoint(8);
new Uint8ClampedArray(5);
FuzzerInjectionPoint(9);
12 / 12;
FuzzerInjectionPoint(10);
new Uint8ClampedArray(2198);
FuzzerInjectionPoint(11);
function f19(a20, a21, a22) {
FuzzerInjectionPoint(12);
    a22 ?? a22;
FuzzerInjectionPoint(13);
    [-1120568281,44190,-10651,97612563,4294967295,8,-1014108854,4];
FuzzerInjectionPoint(14);
    function f26() {
FuzzerInjectionPoint(15);
        const v28 = Array();
FuzzerInjectionPoint(16);
        try { v28.findIndex(Array); } catch (e) {}
FuzzerInjectionPoint(17);
        class C34 {

        }
FuzzerInjectionPoint(19);
        new C34();
FuzzerInjectionPoint(20);
        function f38() {
FuzzerInjectionPoint(21);
            const v47 = {

                p(a40, a41) {
FuzzerInjectionPoint(23);
                    super["size"] = "size";
FuzzerInjectionPoint(24);
                    function F42(a44, a45) {
FuzzerInjectionPoint(25);
                        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
                        this.b = v28;
FuzzerInjectionPoint(27);
                    }
FuzzerInjectionPoint(28);
                    new F42("bigint", "size");
FuzzerInjectionPoint(29);
                },

            };
FuzzerInjectionPoint(31);
            [Set,1073741824,419.3893268141735,v47.p(f38, 1073741824)];
FuzzerInjectionPoint(32);
            v47["p"]("p");
FuzzerInjectionPoint(33);
            return f38;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        return f26;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    f26();
FuzzerInjectionPoint(38);
    const v53 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(39);
    function f54(a55, a56) {
FuzzerInjectionPoint(40);
        %OptimizeFunctionOnNextCall(f26);
FuzzerInjectionPoint(41);
        f26();
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    v53.toString = f54;
FuzzerInjectionPoint(44);
    class C58 extends Set {

        [v53] = v53;

    }
FuzzerInjectionPoint(47);
    const v61 = new BigUint64Array(459);
FuzzerInjectionPoint(48);
    Array.from(v61);
FuzzerInjectionPoint(49);
    const v64 = a20 ?? a20;
FuzzerInjectionPoint(50);
    v64 ?? v64;
FuzzerInjectionPoint(51);
    const v69 = Symbol.apply(a21).description;
FuzzerInjectionPoint(52);
    v69 ?? v69;
FuzzerInjectionPoint(53);
    Symbol.for(v69);
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v72 = f19();
FuzzerInjectionPoint(56);
const v73 = f19(f19, v72, v72);
FuzzerInjectionPoint(57);
const v74 = v73 ?? v73;
FuzzerInjectionPoint(58);
v74 ?? v74;
FuzzerInjectionPoint(59);
f19();
FuzzerInjectionPoint(60);
for (let v77 = 0; v77 < 5; v77++) {
FuzzerInjectionPoint(61);
}