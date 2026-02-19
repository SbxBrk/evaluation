
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    if (f0 === undefined) {
FuzzerInjectionPoint(6);
        const t5 = "replace";
FuzzerInjectionPoint(7);
        t5.length = 16;
FuzzerInjectionPoint(8);
        class C6 {

            #m(a8) {
FuzzerInjectionPoint(10);
            }

        }
FuzzerInjectionPoint(12);
        for (const v9 of "replace") {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v10 = new C6();
FuzzerInjectionPoint(15);
        const v11 = v10?.constructor;
FuzzerInjectionPoint(16);
        try { v11(); } catch (e) {}
FuzzerInjectionPoint(17);
        function F13(a15) {
FuzzerInjectionPoint(18);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        class C16 extends F13 {

        }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(28);
f1();