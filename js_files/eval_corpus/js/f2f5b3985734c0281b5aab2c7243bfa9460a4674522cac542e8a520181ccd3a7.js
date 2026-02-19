
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = 2124502310;
FuzzerInjectionPoint(4);
    this.a = 2124502310;
FuzzerInjectionPoint(5);
    this.c = 2124502310;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = 4096 >>> 4096;
FuzzerInjectionPoint(8);
class C7 {

    set f(a9) {
FuzzerInjectionPoint(10);
    }

    #d = -32407;

    #e = F0;

    8 = F0;

    static #h = F0;

    b;

}
FuzzerInjectionPoint(17);
new Proxy(F0, {});
FuzzerInjectionPoint(18);
const v13 = new C7();
FuzzerInjectionPoint(19);
let v14 = v13?.constructor;
FuzzerInjectionPoint(20);
try { new v14(); } catch (e) {}
FuzzerInjectionPoint(21);
const v16 = new C7();
FuzzerInjectionPoint(22);
v16.e = v16;
FuzzerInjectionPoint(23);
new C7();
FuzzerInjectionPoint(24);
function f18() {
FuzzerInjectionPoint(25);
    function f19() {
FuzzerInjectionPoint(26);
        return f19;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    class C20 extends f19 {

        static {
FuzzerInjectionPoint(30);
            try {
FuzzerInjectionPoint(31);
                this.o(f19, this, C20, this);
FuzzerInjectionPoint(32);
            } catch(e23) {
FuzzerInjectionPoint(33);
                e23.name;
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
        }

        static #d;

    }
FuzzerInjectionPoint(38);
    const v25 = [512,9];
FuzzerInjectionPoint(39);
    v25[1] = v25;
FuzzerInjectionPoint(40);
    Math ^ Math;
FuzzerInjectionPoint(41);
    function F28(a30, a31) {
FuzzerInjectionPoint(42);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(43);
        try { this(a31); } catch (e) {}
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    F28.e = F28;
FuzzerInjectionPoint(46);
    const v33 = new F28(Math);
FuzzerInjectionPoint(47);
    const t46 = v33?.constructor;
FuzzerInjectionPoint(48);
    new t46(Math);
FuzzerInjectionPoint(49);
    return v25;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f18();
FuzzerInjectionPoint(52);
f18();
FuzzerInjectionPoint(53);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(54);
const v38 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(55);
function f39(a40, a41) {
FuzzerInjectionPoint(56);
    a40[1] = a40;
FuzzerInjectionPoint(57);
    a41 ?? a41;
FuzzerInjectionPoint(58);
    return a41 in a40;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
f39(F0, C7);
FuzzerInjectionPoint(61);
v38[Symbol] = f39;
FuzzerInjectionPoint(62);
function f46() {
FuzzerInjectionPoint(63);
    -163530867 - -163530867;
FuzzerInjectionPoint(64);
    const v49 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(65);
    try { (4294967296).toPrecision(v38); } catch (e) {}
FuzzerInjectionPoint(66);
    const v56 = {

        valueOf(a53) {
FuzzerInjectionPoint(68);
            a53 ?? a53;
FuzzerInjectionPoint(69);
            for (let v55 = 0; v55 < 5; v55++) {
FuzzerInjectionPoint(70);
            }
FuzzerInjectionPoint(71);
        },

    };
FuzzerInjectionPoint(73);
    v14 = v38;
FuzzerInjectionPoint(74);
    let v58 = -256;
FuzzerInjectionPoint(75);
    let v60 = -1000000000.0;
FuzzerInjectionPoint(76);
    const v61 = v60++;
FuzzerInjectionPoint(77);
    Math.sin(v61);
FuzzerInjectionPoint(78);
    v60 ?? 1073741824;
FuzzerInjectionPoint(79);
    !v61;
FuzzerInjectionPoint(80);
    const v65 = Math.cos(v60);
FuzzerInjectionPoint(81);
    let v66 = v56.valueOf();
FuzzerInjectionPoint(82);
    v66 ?? v66;
FuzzerInjectionPoint(83);
    for (let v69 = 0; v69 < 5; v69++) {
FuzzerInjectionPoint(84);
        const v70 = v49[v69];
FuzzerInjectionPoint(85);
        v70 - v70;
FuzzerInjectionPoint(86);
        const v72 = /Aa|bc/mdi;
FuzzerInjectionPoint(87);
        v72.toString = Date;
FuzzerInjectionPoint(88);
        const v73 = v72.constructor;
FuzzerInjectionPoint(89);
        v73.e = v73;
FuzzerInjectionPoint(90);
        class C75 extends WeakMap {

        }
FuzzerInjectionPoint(92);
        const v76 = [v70];
FuzzerInjectionPoint(93);
        function f77(a78, a79) {
FuzzerInjectionPoint(94);
            ~v76;
FuzzerInjectionPoint(95);
            const v81 = {

                apply: f39,

                call: Symbol,

                construct: Date,

                defineProperty: f18,

                deleteProperty: Date,

                get: f46,

                getOwnPropertyDescriptor: f39,

                getPrototypeOf: f18,

                isExtensible: f18,

                preventExtensions: Date,

            };
FuzzerInjectionPoint(107);
            new Proxy(v72, v81);
FuzzerInjectionPoint(108);
        }
FuzzerInjectionPoint(109);
    }
FuzzerInjectionPoint(110);
    v49[127] %= v65;
FuzzerInjectionPoint(111);
    v5 & v49;
FuzzerInjectionPoint(112);
    v58 = 1073741824;
FuzzerInjectionPoint(113);
    [v66,v66,C7] = v49;
FuzzerInjectionPoint(114);
    const v86 = %WasmStruct();
FuzzerInjectionPoint(115);
    return -163530867;
FuzzerInjectionPoint(116);
}
FuzzerInjectionPoint(117);
const v87 = f46();
FuzzerInjectionPoint(118);
v87 >> v87;
FuzzerInjectionPoint(119);
f46();
FuzzerInjectionPoint(120);
%OptimizeMaglevOnNextCall(f46);
FuzzerInjectionPoint(121);
f46();
FuzzerInjectionPoint(122);
f18();