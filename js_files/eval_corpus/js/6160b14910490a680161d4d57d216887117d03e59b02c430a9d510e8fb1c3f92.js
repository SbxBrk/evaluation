
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = /abc?/musg;
FuzzerInjectionPoint(2);
const v4 = /W/dsgi;
FuzzerInjectionPoint(3);
const v5 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    a7 ?? a7;
FuzzerInjectionPoint(6);
    a8 ?? a8;
FuzzerInjectionPoint(7);
    const v11 = a7.flags;
FuzzerInjectionPoint(8);
    a7.flags;
FuzzerInjectionPoint(9);
    const v15 = {

        105: a7,

        p(a14) {
FuzzerInjectionPoint(12);
            super.d ||= a14;
FuzzerInjectionPoint(13);
            return a7;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    const v16 = v15[105];
FuzzerInjectionPoint(17);
    v16.a = v16;
FuzzerInjectionPoint(18);
    v16.unicode;
FuzzerInjectionPoint(19);
    const v18 = v16.constructor;
FuzzerInjectionPoint(20);
    v18.$_[0];
FuzzerInjectionPoint(21);
    const v21 = new v18(v15);
FuzzerInjectionPoint(22);
    v21 ?? v21;
FuzzerInjectionPoint(23);
    function F23(a25, a26, a27) {
FuzzerInjectionPoint(24);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    F23.toString();
FuzzerInjectionPoint(27);
    const v29 = new F23(v4, v4);
FuzzerInjectionPoint(28);
    const v30 = v29.__lookupGetter__;
FuzzerInjectionPoint(29);
    try { new v30("e"); } catch (e) {}
FuzzerInjectionPoint(30);
    v29.f;
FuzzerInjectionPoint(31);
    const v33 = v29.constructor;
FuzzerInjectionPoint(32);
    const v34 = new v33(-1856185337, -1856185337, a7);
FuzzerInjectionPoint(33);
    const t32 = v34.constructor;
FuzzerInjectionPoint(34);
    new t32(v11, 1.0);
FuzzerInjectionPoint(35);
    const v38 = /abc?/musg.__proto__;
FuzzerInjectionPoint(36);
    v38.c = v38;
FuzzerInjectionPoint(37);
    const v39 = new v33(v16, v16);
FuzzerInjectionPoint(38);
    v39.a = v39;
FuzzerInjectionPoint(39);
    return 1.0;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
try { f6.call(); } catch (e) {}
FuzzerInjectionPoint(42);
f6(v4);
FuzzerInjectionPoint(43);
const v42 = v3.__proto__;
FuzzerInjectionPoint(44);
f6(v42);
FuzzerInjectionPoint(45);
f6(v42);
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(47);
f6(v5);