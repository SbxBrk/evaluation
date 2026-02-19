
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static 7;

    static {
FuzzerInjectionPoint(4);
    }

    static #c = -536870912;

    constructor(a6, a7) {
FuzzerInjectionPoint(7);
    }

    #h;

    static g;

    p(a9, a10) {
FuzzerInjectionPoint(11);
        function f11() {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f11();
FuzzerInjectionPoint(14);
        ([4294967296,-8,127,-9007199254740992,-9223372036854775807,10,-14]).toLocaleString();
FuzzerInjectionPoint(15);
        const v15 = (a16, a17, a18) => {
FuzzerInjectionPoint(16);
            let v20 = 268435456;
FuzzerInjectionPoint(17);
            const v21 = ++v20;
FuzzerInjectionPoint(18);
            a9 - a18;
FuzzerInjectionPoint(19);
            Math.expm1(v21);
FuzzerInjectionPoint(20);
            ~"n";
FuzzerInjectionPoint(21);
            const v25 = [8,1024,23499,268435441,268435439,54851];
FuzzerInjectionPoint(22);
            function f26() {
FuzzerInjectionPoint(23);
                const v27 = {};
FuzzerInjectionPoint(24);
                const v28 = v27.valueOf(v27, v25);
FuzzerInjectionPoint(25);
                try { v28.entries(); } catch (e) {}
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            for (let v30 = 0; v30 < 100; v30++) {
FuzzerInjectionPoint(28);
                f26();
FuzzerInjectionPoint(29);
            }
FuzzerInjectionPoint(30);
            return a10;
FuzzerInjectionPoint(31);
        };
FuzzerInjectionPoint(32);
        return a10;
FuzzerInjectionPoint(33);
    }

}
FuzzerInjectionPoint(35);
const v32 = new C3();
FuzzerInjectionPoint(36);
const v33 = new C3();
FuzzerInjectionPoint(37);
new C3();
FuzzerInjectionPoint(38);
function F35(a37, a38, a39, a40) {
FuzzerInjectionPoint(39);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
    this.b = F35;
FuzzerInjectionPoint(41);
    this.f = -536870912;
FuzzerInjectionPoint(42);
    this.a = "n";
FuzzerInjectionPoint(43);
    this.b = a39;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v41 = new F35(v33, v33, -536870912, v33);
FuzzerInjectionPoint(46);
const v42 = new F35(v41, v32, 883.7415013541286, v41);
FuzzerInjectionPoint(47);
new F35(v33, -536870912, v42, v32);
FuzzerInjectionPoint(48);
function f47() {
FuzzerInjectionPoint(49);
    const v48 = [536870912,4];
FuzzerInjectionPoint(50);
    Object.defineProperty(v48, 7, { configurable: true, enumerable: true, value: v48 });
FuzzerInjectionPoint(51);
    for (let [i64, i65] = (() => {
FuzzerInjectionPoint(52);
            class C51 {

            }
FuzzerInjectionPoint(54);
            function f52(a53) {
FuzzerInjectionPoint(55);
                a53 >>> a53;
FuzzerInjectionPoint(56);
                const v60 = {

                    f: a53,

                    [0](a56) {
FuzzerInjectionPoint(59);
                    },

                    set g(a58) {
FuzzerInjectionPoint(61);
                        super.max(a58, C51, a53);
FuzzerInjectionPoint(62);
                    },

                };
FuzzerInjectionPoint(64);
                return "a";
FuzzerInjectionPoint(65);
            }
FuzzerInjectionPoint(66);
            f52();
FuzzerInjectionPoint(67);
            %OptimizeFunctionOnNextCall(f52);
FuzzerInjectionPoint(68);
            0 !== 0;
FuzzerInjectionPoint(69);
            return [0, 10];
FuzzerInjectionPoint(70);
        })();

        (() => {
FuzzerInjectionPoint(72);
            i65 !== i65;
FuzzerInjectionPoint(73);
            function f67() {
FuzzerInjectionPoint(74);
                const v70 = Uint8Array.bind(Uint8Array, Uint8Array);
FuzzerInjectionPoint(75);
                v70.name;
FuzzerInjectionPoint(76);
                Uint32Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(77);
                return v70;
FuzzerInjectionPoint(78);
            }
FuzzerInjectionPoint(79);
            const v73 = i64 !== i64;
FuzzerInjectionPoint(80);
            v73 && v73;
FuzzerInjectionPoint(81);
            return i64;
FuzzerInjectionPoint(82);
        })();

        ) {
FuzzerInjectionPoint(84);
    }
FuzzerInjectionPoint(85);
    const v79 = v48[7];
FuzzerInjectionPoint(86);
    v79 ?? v79;
FuzzerInjectionPoint(87);
    return f47;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
const v84 = {

    set a(a83) {
FuzzerInjectionPoint(91);
    },

};
FuzzerInjectionPoint(93);
v84.toUpperCase = 7;
FuzzerInjectionPoint(94);
f47();
FuzzerInjectionPoint(95);
f47();
FuzzerInjectionPoint(96);
%OptimizeMaglevOnNextCall(f47);
FuzzerInjectionPoint(97);
f47();