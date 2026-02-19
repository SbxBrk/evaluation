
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
    for (const v3 in "2") {
FuzzerInjectionPoint(6);
        function f4() {
FuzzerInjectionPoint(7);
            return f1;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        if (f4 === undefined) {
FuzzerInjectionPoint(10);
            class C8 {

            }
FuzzerInjectionPoint(12);
            for (const v9 of "replace") {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v10 = new C8();
FuzzerInjectionPoint(15);
            const v11 = v10?.constructor;
FuzzerInjectionPoint(16);
            try { v11(f0); } catch (e) {}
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
    }
FuzzerInjectionPoint(24);
    return f1;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v17 = f1();
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
const v20 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(29);
function f21(a22, a23) {
FuzzerInjectionPoint(30);
    %OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(31);
    v17();
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
v20.toString = f21;
FuzzerInjectionPoint(34);
class C25 extends Set {

    [v20] = v20;

}