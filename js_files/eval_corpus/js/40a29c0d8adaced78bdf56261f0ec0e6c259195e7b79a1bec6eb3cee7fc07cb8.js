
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
    a4.flags;
FuzzerInjectionPoint(6);
    const v8 = ({ 105: a4 })[105];
FuzzerInjectionPoint(7);
    function f9() {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f10(a11) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Object.defineProperty(v8, "a", { configurable: true, get: f9, set: f10 });
FuzzerInjectionPoint(12);
    v8.unicode;
FuzzerInjectionPoint(13);
    v8.constructor;
FuzzerInjectionPoint(14);
    function F14(a16, a17, a18) {
FuzzerInjectionPoint(15);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
        a16.b = a16;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v19 = new F14(v1);
FuzzerInjectionPoint(19);
    const t18 = v19.constructor;
FuzzerInjectionPoint(20);
    new t18(v8);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v22 = v0.__proto__;
FuzzerInjectionPoint(23);
f3(v22);
FuzzerInjectionPoint(24);
f3(v22);
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(26);
f3(v2);
FuzzerInjectionPoint(27);