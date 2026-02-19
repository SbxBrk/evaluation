
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2092088784,1073741824,268435439,536870889,1003867218,-2089570930];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = { h: v0 };
FuzzerInjectionPoint(5);
        try { v7.setUTCMonth(v0); } catch (e) {}
FuzzerInjectionPoint(6);
        let v9 = arguments;
FuzzerInjectionPoint(7);
        ({"b":v9,"callee":v9,"length":v9,...v9} = v9);
FuzzerInjectionPoint(8);
        return 10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return -4294967295 >= f4(f4, f4);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);