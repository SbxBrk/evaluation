
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /abc?/musg;
FuzzerInjectionPoint(2);
const v3 = /W/dsgi;
FuzzerInjectionPoint(3);
const v4 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    a6.e = a6;
FuzzerInjectionPoint(6);
    a7.a = a7;
FuzzerInjectionPoint(7);
    const v8 = a6.flags;
FuzzerInjectionPoint(8);
    v8 == v8;
FuzzerInjectionPoint(9);
    a6.flags;
FuzzerInjectionPoint(10);
    a6.dotAll = a6;
FuzzerInjectionPoint(11);
    const v13 = {

        105: a6,

        ...v3,

        __proto__: v3,

        p(a12) {
FuzzerInjectionPoint(16);
            super.d ||= a12;
FuzzerInjectionPoint(17);
            return a6;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    const v14 = v13[105];
FuzzerInjectionPoint(21);
    v14.unicode;
FuzzerInjectionPoint(22);
    const v16 = v14.constructor;
FuzzerInjectionPoint(23);
    v16.$_;
FuzzerInjectionPoint(24);
    try { new v16(v13, v8); } catch (e) {}
FuzzerInjectionPoint(25);
    function F19(a21, a22, a23) {
FuzzerInjectionPoint(26);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
        a21.b = a21;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    F19.toString();
FuzzerInjectionPoint(30);
    const v25 = new F19(v3, v3);
FuzzerInjectionPoint(31);
    v25.f;
FuzzerInjectionPoint(32);
    const v27 = v25.constructor;
FuzzerInjectionPoint(33);
    new v27(-1856185337, -1856185337, a6);
FuzzerInjectionPoint(34);
    const v29 = new v27(v14, v14, v25);
FuzzerInjectionPoint(35);
    v29.a = v29;
FuzzerInjectionPoint(36);
    const v30 = new F19(v2, a7, v2);
FuzzerInjectionPoint(37);
    v30.c = v30;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
try { f5.call(); } catch (e) {}
FuzzerInjectionPoint(40);
Object.defineProperty(f5, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(41);
f5(v3, v3);
FuzzerInjectionPoint(42);
const v33 = v2.__proto__;
FuzzerInjectionPoint(43);
f5(v33, f5);
FuzzerInjectionPoint(44);
f5(v33, f5);
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(46);
f5(v4, v2);