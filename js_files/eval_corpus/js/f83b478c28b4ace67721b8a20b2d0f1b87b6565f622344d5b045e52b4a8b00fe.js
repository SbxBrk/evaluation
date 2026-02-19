
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = /abc?/musg;
FuzzerInjectionPoint(3);
const v2 = /W/dsgi;
FuzzerInjectionPoint(4);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    const v7 = a6 ?? a6;
FuzzerInjectionPoint(7);
    v7 ?? v7;
FuzzerInjectionPoint(8);
    const v9 = a5.flags;
FuzzerInjectionPoint(9);
    v9[1] = v9;
FuzzerInjectionPoint(10);
    const v10 = { 105: a5 };
FuzzerInjectionPoint(11);
    const v11 = v10[105];
FuzzerInjectionPoint(12);
    v11.a = v11;
FuzzerInjectionPoint(13);
    const v12 = v11.constructor;
FuzzerInjectionPoint(14);
    const v13 = v12.$_;
FuzzerInjectionPoint(15);
    v13.blink();
FuzzerInjectionPoint(16);
    const v15 = v13[0];
FuzzerInjectionPoint(17);
    const v16 = `
FuzzerInjectionPoint(18);
        function f17() {
FuzzerInjectionPoint(19);
            return f17;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    `;
FuzzerInjectionPoint(22);
    eval(v16);
FuzzerInjectionPoint(23);
    try { v15.lastIndexOf(v0); } catch (e) {}
FuzzerInjectionPoint(24);
    v12(v10);
FuzzerInjectionPoint(25);
    function F22(a24, a25, a26) {
FuzzerInjectionPoint(26);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    new F22(v2);
FuzzerInjectionPoint(29);
    return v2;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f4(v2);
FuzzerInjectionPoint(32);
f4(v1);
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(34);
f4(v3);
FuzzerInjectionPoint(35);