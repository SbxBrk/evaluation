
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1073741823,-9007199254740992,-447492110,-114487912];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = f2.name;
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        const v8 = ([-2147483649,341926594,5]).flat();
FuzzerInjectionPoint(6);
        const v9 = v8[1];
FuzzerInjectionPoint(7);
        v9 ^ v9;
FuzzerInjectionPoint(8);
        const v11 = {};
FuzzerInjectionPoint(9);
        v8[1];
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f6();
FuzzerInjectionPoint(12);
    f6();
FuzzerInjectionPoint(13);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(14);
    f6();
FuzzerInjectionPoint(15);
    v5.localeCompare();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);