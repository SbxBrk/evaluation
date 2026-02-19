
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { [1073741824]: -1073741824, [-1073741824]: -1073741824, ...-1073741824 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0();
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
f0[1073741824];
FuzzerInjectionPoint(7);
846850749 - 846850749;
FuzzerInjectionPoint(8);
let v11 = -1287476568n;
FuzzerInjectionPoint(9);
v11++;
FuzzerInjectionPoint(10);
function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    ~a19;
FuzzerInjectionPoint(13);
    this.e = -8n;
FuzzerInjectionPoint(14);
    this.g = -6n;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v22 = new F15(846850749, 39858, 63868);
FuzzerInjectionPoint(17);
const v23 = new F15(39858, 39858, 39858, f0);
FuzzerInjectionPoint(18);
[];
FuzzerInjectionPoint(19);
function f26() {
FuzzerInjectionPoint(20);
    [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f26 ?? f26;
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(24);
const v29 = new Set();
FuzzerInjectionPoint(25);
function f30() {
FuzzerInjectionPoint(26);
    let [v31] = v29;
FuzzerInjectionPoint(27);
    const v51 = {

        __proto__: v31,

        16: -6n,

        g: Uint32Array,

        a: 846850749,

        p(a35, a36) {
FuzzerInjectionPoint(33);
            [39858,v23,a35,-6n];
FuzzerInjectionPoint(34);
            const v39 = [];
FuzzerInjectionPoint(35);
            Reflect.apply(v29.keys, v29, v39);
FuzzerInjectionPoint(36);
            function f43(a44, a45) {
FuzzerInjectionPoint(37);
                const v47 = ("undefined").constructor.fromCharCode(a44);
FuzzerInjectionPoint(38);
                try { v47.codePointAt("undefined"); } catch (e) {}
FuzzerInjectionPoint(39);
                return Set;
FuzzerInjectionPoint(40);
            }
FuzzerInjectionPoint(41);
            const v49 = f43(f43);
FuzzerInjectionPoint(42);
            v49.name;
FuzzerInjectionPoint(43);
            %OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(44);
            return v49;
FuzzerInjectionPoint(45);
        },

    };
FuzzerInjectionPoint(47);
    const v52 = v51.p(Uint32Array, f30, Set, v29);
FuzzerInjectionPoint(48);
    try { v52(); } catch (e) {}
FuzzerInjectionPoint(49);
    const t48 = "p";
FuzzerInjectionPoint(50);
    t48[0] = "p";
FuzzerInjectionPoint(51);
    const v55 = v51["p"]();
FuzzerInjectionPoint(52);
    v55.length = v55;
FuzzerInjectionPoint(53);
    return f30;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v56 = f30();
FuzzerInjectionPoint(56);
f30();
FuzzerInjectionPoint(57);
const v58 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(58);
function f59(a60, a61) {
FuzzerInjectionPoint(59);
    %OptimizeFunctionOnNextCall(v56);
FuzzerInjectionPoint(60);
    v56();
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
v58.toString = f59;
FuzzerInjectionPoint(63);
class C63 extends Set {

    [v58] = v58;

    static #valueOf(a65, a66) {
FuzzerInjectionPoint(66);
        v22.e = this;
FuzzerInjectionPoint(67);
    }

    static g = 63868;

}