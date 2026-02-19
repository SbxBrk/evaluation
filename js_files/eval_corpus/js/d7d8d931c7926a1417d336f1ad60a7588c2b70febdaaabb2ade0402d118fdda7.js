
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    valueOf(a5, a6) {
FuzzerInjectionPoint(3);
        let v4 = this;
FuzzerInjectionPoint(4);
        a5 = v4;
FuzzerInjectionPoint(5);
        super.e = "value";
FuzzerInjectionPoint(6);
        const v7 = ("value")[10];
FuzzerInjectionPoint(7);
        Object.defineProperty(v7, 6, { configurable: true, value: v7 });
FuzzerInjectionPoint(8);
        v4 ??= v7;
FuzzerInjectionPoint(9);
        return a5;
FuzzerInjectionPoint(10);
    }

    ["9"] = "value";

    ["xGJ2"];

}
FuzzerInjectionPoint(14);
const v8 = new C3();
FuzzerInjectionPoint(15);
const v9 = new C3();
FuzzerInjectionPoint(16);
new C3();
FuzzerInjectionPoint(17);
[326.76661412610906];
FuzzerInjectionPoint(18);
[-1.0];
FuzzerInjectionPoint(19);
[537437.812836813];
FuzzerInjectionPoint(20);
const v16 = /abc?/musg;
FuzzerInjectionPoint(21);
v16.a = -1856185337;
FuzzerInjectionPoint(22);
const v17 = /W/dsgi;
FuzzerInjectionPoint(23);
v17.e = v8;
FuzzerInjectionPoint(24);
const v18 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(25);
function f19() {
FuzzerInjectionPoint(26);
    let v22 = -2147483648;
FuzzerInjectionPoint(27);
    const v23 = --v22;
FuzzerInjectionPoint(28);
    536870887 & "xGJ2";
FuzzerInjectionPoint(29);
    Math.hypot("9");
FuzzerInjectionPoint(30);
    "xGJ2" ^ v23;
FuzzerInjectionPoint(31);
    ~"9";
FuzzerInjectionPoint(32);
    return C3;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
v18.constructor = f19;
FuzzerInjectionPoint(35);
function f28(a29, a30) {
FuzzerInjectionPoint(36);
    function f31(a32, a33) {
FuzzerInjectionPoint(37);
        return v9;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    a29.constructor = f31;
FuzzerInjectionPoint(40);
    a29.e = a29;
FuzzerInjectionPoint(41);
    a30.a = a30;
FuzzerInjectionPoint(42);
    const v37 = a29.flags;
FuzzerInjectionPoint(43);
    v37 == v37;
FuzzerInjectionPoint(44);
    a29.flags;
FuzzerInjectionPoint(45);
    a29.dotAll = a29;
FuzzerInjectionPoint(46);
    const v42 = {

        105: a29,

        ...v17,

        __proto__: v17,

        f: 1,

        maxByteLength: -1856185337,

        p(a41) {
FuzzerInjectionPoint(53);
            super.d ||= a41;
FuzzerInjectionPoint(54);
            return a29;
FuzzerInjectionPoint(55);
        },

    };
FuzzerInjectionPoint(57);
    const v43 = v42[105];
FuzzerInjectionPoint(58);
    function f44() {
FuzzerInjectionPoint(59);
        return -1856185337;
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    function f45(a46) {
FuzzerInjectionPoint(62);
        function f47() {
FuzzerInjectionPoint(63);
            function f48() {
FuzzerInjectionPoint(64);
                const v49 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(65);
                for (let v50 = 0; v50 < 5; v50++) {
FuzzerInjectionPoint(66);
                    v49[f47];
FuzzerInjectionPoint(67);
                }
FuzzerInjectionPoint(68);
                return f47;
FuzzerInjectionPoint(69);
            }
FuzzerInjectionPoint(70);
            f48();
FuzzerInjectionPoint(71);
            f48();
FuzzerInjectionPoint(72);
            %OptimizeMaglevOnNextCall(f48);
FuzzerInjectionPoint(73);
            f48();
FuzzerInjectionPoint(74);
            return f47;
FuzzerInjectionPoint(75);
        }
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
    Object.defineProperty(v43, "a", { configurable: true, get: f44, set: f45 });
FuzzerInjectionPoint(78);
    v43.unicode;
FuzzerInjectionPoint(79);
    const v56 = v43.constructor;
FuzzerInjectionPoint(80);
    v56.$_;
FuzzerInjectionPoint(81);
    try { new v56(v42, v37); } catch (e) {}
FuzzerInjectionPoint(82);
    function F59(a61, a62, a63) {
FuzzerInjectionPoint(83);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(84);
        a61.b = a61;
FuzzerInjectionPoint(85);
    }
FuzzerInjectionPoint(86);
    F59.toString();
FuzzerInjectionPoint(87);
    const v65 = new F59(v17, v17);
FuzzerInjectionPoint(88);
    v65.f = a29;
FuzzerInjectionPoint(89);
    v65.f;
FuzzerInjectionPoint(90);
    const v67 = v65.constructor;
FuzzerInjectionPoint(91);
    new v67(-1856185337, -1856185337, a29);
FuzzerInjectionPoint(92);
    const v69 = new v67(v43, v43, v65);
FuzzerInjectionPoint(93);
    v69.a = v69;
FuzzerInjectionPoint(94);
    const v70 = new F59(v16, a30, v16);
FuzzerInjectionPoint(95);
    function f71() {
FuzzerInjectionPoint(96);
    }
FuzzerInjectionPoint(97);
    function f72(a73) {
FuzzerInjectionPoint(98);
    }
FuzzerInjectionPoint(99);
    Object.defineProperty(v70, "c", { configurable: true, enumerable: true, get: f71, set: f72 });
FuzzerInjectionPoint(100);
    v70.c = v70;
FuzzerInjectionPoint(101);
}
FuzzerInjectionPoint(102);
try { f28.call(); } catch (e) {}
FuzzerInjectionPoint(103);
Object.defineProperty(f28, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(104);
f28(v17, v17);
FuzzerInjectionPoint(105);
f28(v16.__proto__, f28);
FuzzerInjectionPoint(106);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(107);
f28(v18, v16);