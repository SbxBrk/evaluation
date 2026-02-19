
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = /V(a\1)(?:a?)?/ugiy;
FuzzerInjectionPoint(3);
    function f7(a8) {
FuzzerInjectionPoint(4);
        const v12 = constructor();
FuzzerInjectionPoint(5);
        function F13(a15, a16, a17) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            this.h = v6;
FuzzerInjectionPoint(8);
            this.g = a4;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        new F13(1000.0, a2);
FuzzerInjectionPoint(11);
        new F13(1000.0, a3);
FuzzerInjectionPoint(12);
        new F13();
FuzzerInjectionPoint(13);
        const v22 = v12.Intl.DurationFormat;
FuzzerInjectionPoint(14);
        const v23 = new v22();
FuzzerInjectionPoint(15);
        try { v23.format(v22); } catch (e) {}
FuzzerInjectionPoint(16);
        const v25 = new Int8Array(1354);
FuzzerInjectionPoint(17);
        v25[v25[921]] %= 256;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f7();
FuzzerInjectionPoint(20);
    return f7(a4);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v29 = f1();
FuzzerInjectionPoint(23);
const v30 = f1(v29, v29, v29);
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
f1(v30, f1, f1);
FuzzerInjectionPoint(26);