
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /W/dsgi;
FuzzerInjectionPoint(3);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a5.a = a5;
FuzzerInjectionPoint(6);
    const v6 = a4.flags;
FuzzerInjectionPoint(7);
    v6 == v6;
FuzzerInjectionPoint(8);
    const v9 = ({ 105: a4, ...v1, __proto__: v1 })[105];
FuzzerInjectionPoint(9);
    const t8 = v9?.constructor;
FuzzerInjectionPoint(10);
    t8();
FuzzerInjectionPoint(11);
    function F12(a14, a15, a16) {
FuzzerInjectionPoint(12);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        a15.g = a15;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v17 = new F12(v1, v1);
FuzzerInjectionPoint(16);
    const t15 = v17.constructor;
FuzzerInjectionPoint(17);
    new t15(v9, v9);
FuzzerInjectionPoint(18);
    return v2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3(v1, v1);
FuzzerInjectionPoint(21);
const v21 = v0.__proto__;
FuzzerInjectionPoint(22);
f3(v21, f3);
FuzzerInjectionPoint(23);
f3(v21, f3);
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(25);
f3(v2, v0);
FuzzerInjectionPoint(26);