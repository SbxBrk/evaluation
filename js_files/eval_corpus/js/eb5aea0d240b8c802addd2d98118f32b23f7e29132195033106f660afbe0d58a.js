
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int32Array(16);
FuzzerInjectionPoint(2);
const v5 = /W/dsgi;
FuzzerInjectionPoint(3);
const v6 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f7(a8, a9) {
FuzzerInjectionPoint(5);
    try { a8.compile(a9, -65535n); } catch (e) {}
FuzzerInjectionPoint(6);
    const v11 = { 105: a8, ...v4 };
FuzzerInjectionPoint(7);
    const v12 = v11[105];
FuzzerInjectionPoint(8);
    v12 & v12;
FuzzerInjectionPoint(9);
    const v14 = v12.constructor;
FuzzerInjectionPoint(10);
    function F15(a17, a18, a19) {
FuzzerInjectionPoint(11);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
        this(v14);
FuzzerInjectionPoint(13);
        a17.compile(v11);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a9;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f7(4085n);
FuzzerInjectionPoint(18);
f7(v5);
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(20);
f7(v6);
FuzzerInjectionPoint(21);