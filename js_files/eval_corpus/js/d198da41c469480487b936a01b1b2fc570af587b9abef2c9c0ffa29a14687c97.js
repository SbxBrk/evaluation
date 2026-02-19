
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {};
FuzzerInjectionPoint(2);
const v8 = Math.sinh(!1.6710327459404571e+308);
FuzzerInjectionPoint(3);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f14() {
FuzzerInjectionPoint(7);
    function f15(a16) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(10);
        a19 ?? a19;
FuzzerInjectionPoint(11);
        const v23 = a19 * 23588;
FuzzerInjectionPoint(12);
        (v23 ** v23) + 23588;
FuzzerInjectionPoint(13);
        return f15;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    try { f17(f17, f15, f17); } catch (e) {}
FuzzerInjectionPoint(16);
    f17();
FuzzerInjectionPoint(17);
    return f14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v28 = [-5,-2];
FuzzerInjectionPoint(20);
function f30(a31) {
FuzzerInjectionPoint(21);
    const v32 = { f: v4 };
FuzzerInjectionPoint(22);
    return v8;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v33 = f30(-2147483648);
FuzzerInjectionPoint(25);
function f34() {
FuzzerInjectionPoint(26);
    (127)[v28];
FuzzerInjectionPoint(27);
    return v33;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f14();
FuzzerInjectionPoint(30);
f14();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(32);
f14();
FuzzerInjectionPoint(33);