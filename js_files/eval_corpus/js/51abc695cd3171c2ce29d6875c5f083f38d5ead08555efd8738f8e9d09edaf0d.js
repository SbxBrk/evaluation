
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = f2();
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    const v13 = {

        [v4](a10, a11, a12) {
FuzzerInjectionPoint(9);
        },

        [v1]: a8,

    };
FuzzerInjectionPoint(12);
    try { v13.includes(); } catch (e) {}
FuzzerInjectionPoint(13);
    function F15() {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    class C17 {

    }
FuzzerInjectionPoint(18);
    const v19 = ({})[105];
FuzzerInjectionPoint(19);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(20);
        ("4294967297").endsWith(a8);
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    class C21 extends F15 {

    }
FuzzerInjectionPoint(24);
    return v19;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f5();
FuzzerInjectionPoint(27);
f5();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(29);
f5();