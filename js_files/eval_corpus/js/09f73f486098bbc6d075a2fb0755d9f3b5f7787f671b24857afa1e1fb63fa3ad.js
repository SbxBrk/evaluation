
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        return a2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4();
FuzzerInjectionPoint(8);
    function f8() {
FuzzerInjectionPoint(9);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
            const v10 = v9 - v9;
FuzzerInjectionPoint(11);
            const v12 = v9 != (v10 << v10);
FuzzerInjectionPoint(12);
            const v14 = { 8: 2745, ..."5vs9K" };
FuzzerInjectionPoint(13);
            v12 || v12;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return f0;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f8();
FuzzerInjectionPoint(18);
    f8();
FuzzerInjectionPoint(19);
    f8();
FuzzerInjectionPoint(20);
    function f19() {
FuzzerInjectionPoint(21);
        return f19;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v23 = {

        [a1](a21, a22) {
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    return a2;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0(f0(), f0, f0);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(31);
f0();