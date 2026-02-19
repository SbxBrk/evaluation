
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v5 = /W/dsgi;
FuzzerInjectionPoint(5);
    function f6(a7, a8) {
FuzzerInjectionPoint(6);
        const v9 = {};
FuzzerInjectionPoint(7);
        const t6 = v9.constructor;
FuzzerInjectionPoint(8);
        const v11 = t6();
FuzzerInjectionPoint(9);
        function F12(a14, a15, a16) {
FuzzerInjectionPoint(10);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
            a15.g = v11;
FuzzerInjectionPoint(12);
            a15.g = a15;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v17 = new F12(v9, v5);
FuzzerInjectionPoint(15);
        const t14 = v17.constructor;
FuzzerInjectionPoint(16);
        new t14(v9, v9);
FuzzerInjectionPoint(17);
        return a1;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f6(f0, f0);
FuzzerInjectionPoint(20);
    f6();
FuzzerInjectionPoint(21);
    return a1;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);