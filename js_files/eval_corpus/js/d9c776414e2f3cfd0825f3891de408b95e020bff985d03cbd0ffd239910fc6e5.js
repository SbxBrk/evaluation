
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
    try { a11(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v33 = {

        [a9](a14, a15) {
FuzzerInjectionPoint(8);
        },

        p(a17, a18) {
FuzzerInjectionPoint(10);
            return a11;
FuzzerInjectionPoint(11);
        },

        f: 0,

        [4]: a9,

        d: f1,

        [f1]: f1,

        p(a20, a21) {
FuzzerInjectionPoint(17);
            return BigInt64Array;
FuzzerInjectionPoint(18);
        },

        d: 85,

        ...4,

        10000: 85,

        10: 1172,

        [undefined](a23, a24, a25) {
FuzzerInjectionPoint(24);
        },

        set h(a27) {
FuzzerInjectionPoint(26);
        },

        ["object"](a29, a30) {
FuzzerInjectionPoint(28);
        },

        get a() {
FuzzerInjectionPoint(30);
            return this;
FuzzerInjectionPoint(31);
        },

        get g() {
FuzzerInjectionPoint(33);
            return 0;
FuzzerInjectionPoint(34);
        },

    };
FuzzerInjectionPoint(36);
    class C34 {

    }
FuzzerInjectionPoint(38);
    function F35() {
FuzzerInjectionPoint(39);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    for (let [...v37] of "object") {
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    class C38 extends F35 {

    }
FuzzerInjectionPoint(45);
    C38.h = C38;
FuzzerInjectionPoint(46);
    function f39(a40, a41, a42) {
FuzzerInjectionPoint(47);
        return a40;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    f39.caller;
FuzzerInjectionPoint(50);
    function f44() {
FuzzerInjectionPoint(51);
        return v33;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    %OptimizeMaglevOnNextCall(f44);
FuzzerInjectionPoint(54);
    return f39;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f8();
FuzzerInjectionPoint(57);
f8(BigInt64Array);
FuzzerInjectionPoint(58);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(59);
f8();