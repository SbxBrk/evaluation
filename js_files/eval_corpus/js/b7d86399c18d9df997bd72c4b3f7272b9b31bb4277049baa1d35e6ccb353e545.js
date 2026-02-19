
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Int8Array(18);
FuzzerInjectionPoint(2);
new Int32Array(397);
FuzzerInjectionPoint(3);
new Int8Array(1679);
FuzzerInjectionPoint(4);
class C12 {

}
FuzzerInjectionPoint(6);
function f13(a14, a15) {
FuzzerInjectionPoint(7);
    const v16 = a14?.constructor;
FuzzerInjectionPoint(8);
    class C20 {

        ["a"] = "a";

        0;

        static [1397931216] = 1397931216;

        [6];

    }
FuzzerInjectionPoint(14);
    new C20();
FuzzerInjectionPoint(15);
    new C20();
FuzzerInjectionPoint(16);
    class C23 extends C20 {

        static #n(a25, a26) {
FuzzerInjectionPoint(18);
            v5.toString = a25;
FuzzerInjectionPoint(19);
            new WeakMap();
FuzzerInjectionPoint(20);
            const v29 = {};
FuzzerInjectionPoint(21);
        }

        o(a31, a32, a33) {
FuzzerInjectionPoint(23);
        }

    }
FuzzerInjectionPoint(25);
    new C23();
FuzzerInjectionPoint(26);
    function f36() {
FuzzerInjectionPoint(27);
        const v38 = ([4,-61572,9,1957989437,1073741824,128,-2]).keys();
FuzzerInjectionPoint(28);
        v38.toArray();
FuzzerInjectionPoint(29);
        v38[0] = v38;
FuzzerInjectionPoint(30);
        for (let v40 = 0; v40 < 5; v40++) {
FuzzerInjectionPoint(31);
            v38[0];
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        const v44 = new Uint8ClampedArray();
FuzzerInjectionPoint(34);
        v44[0] = 1024;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    f36();
FuzzerInjectionPoint(37);
    %OptimizeMaglevOnNextCall(f36);
FuzzerInjectionPoint(38);
    a14[16] = a14;
FuzzerInjectionPoint(39);
    const v47 = new Int8Array(C12, 1397931216, v16);
FuzzerInjectionPoint(40);
    class C49 {

    }
FuzzerInjectionPoint(42);
    function F50() {
FuzzerInjectionPoint(43);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(44);
        this.g = -256;
FuzzerInjectionPoint(45);
        v47 instanceof Int16Array;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    const v54 = new F50();
FuzzerInjectionPoint(48);
    new Uint32Array(3127, v54);
FuzzerInjectionPoint(49);
    a14[16] = a14;
FuzzerInjectionPoint(50);
    const v60 = {

        set e(a59) {
FuzzerInjectionPoint(52);
        },

    };
FuzzerInjectionPoint(54);
    return f13;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
class C61 {

    constructor(a63, a64) {
FuzzerInjectionPoint(58);
        const t57 = this.e;
FuzzerInjectionPoint(59);
        t57(C12);
FuzzerInjectionPoint(60);
        f13(this);
FuzzerInjectionPoint(61);
        %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(62);
        function f68(a69, a70, a71) {
FuzzerInjectionPoint(63);
            function f72(a73, a74, a75) {
FuzzerInjectionPoint(64);
                const v79 = {

                    [a73](a77, a78) {
FuzzerInjectionPoint(66);
                    },

                };
FuzzerInjectionPoint(68);
            }
FuzzerInjectionPoint(69);
            a69 ?? a69;
FuzzerInjectionPoint(70);
            const v84 = {

                [a69](a82, a83) {
FuzzerInjectionPoint(72);
                },

            };
FuzzerInjectionPoint(74);
        }
FuzzerInjectionPoint(75);
        f13(this);
FuzzerInjectionPoint(76);
    }

    e = f13;

}
FuzzerInjectionPoint(79);
new C61();
FuzzerInjectionPoint(80);
new C61();