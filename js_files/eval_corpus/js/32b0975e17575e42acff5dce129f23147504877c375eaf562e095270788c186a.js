
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    m(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        class C12 {

            h = "1073741823";

        }
FuzzerInjectionPoint(6);
        function f13(a14, a15, a16) {
FuzzerInjectionPoint(7);
            const v17 = {

                [a14]: "1073741823",

                ...C12,

                a: a15,

                f: a16,

                b: a16,

            };
FuzzerInjectionPoint(14);
            return v17;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        super[-65535] = a8;
FuzzerInjectionPoint(17);
        new WeakMap();
FuzzerInjectionPoint(18);
        return -65535;
FuzzerInjectionPoint(19);
    }

    static [-65535] = 2147483648n;

    static #a = 2147483648n;

    1732311334 = 2147483648n;

    h;

    static n(a21, a22) {
FuzzerInjectionPoint(25);
        new a22();
FuzzerInjectionPoint(26);
    }

    7;

    constructor(a25) {
FuzzerInjectionPoint(29);
        this in this;
FuzzerInjectionPoint(30);
        super.e;
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
const v30 = new Uint16Array(4096);
FuzzerInjectionPoint(34);
v30[1769] = v30;
FuzzerInjectionPoint(35);
const v31 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(36);
for (let v32 = 0; v32 < 5; v32++) {
FuzzerInjectionPoint(37);
    v31.__proto__ = v32;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
new C3();
FuzzerInjectionPoint(40);
new C3();
FuzzerInjectionPoint(41);
const v35 = new C3();
FuzzerInjectionPoint(42);
[v35];
FuzzerInjectionPoint(43);
[-65535,C3];
FuzzerInjectionPoint(44);
function f38() {
FuzzerInjectionPoint(45);
    const v40 = {

        get f() {
FuzzerInjectionPoint(47);
        },

    };
FuzzerInjectionPoint(49);
    return f38;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
const v41 = f38();
FuzzerInjectionPoint(52);
f38();
FuzzerInjectionPoint(53);
class C43 {

}
FuzzerInjectionPoint(55);
const v45 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(56);
function f46(a47, a48) {
FuzzerInjectionPoint(57);
    ("stack").lastIndexOf("stack");
FuzzerInjectionPoint(58);
    %OptimizeFunctionOnNextCall(v41);
FuzzerInjectionPoint(59);
    v41();
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
v45.toString = f46;
FuzzerInjectionPoint(62);
class C52 extends Set {

    [v45] = v45;

}