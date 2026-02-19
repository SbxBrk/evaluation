
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = v1 >>> v1;
FuzzerInjectionPoint(4);
        const v3 = v2 | v2;
FuzzerInjectionPoint(5);
        v3 - v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f5() {
FuzzerInjectionPoint(8);
        return f5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v7 = new BigInt64Array();
FuzzerInjectionPoint(11);
    const v10 = {

        valueOf() {
FuzzerInjectionPoint(13);
            v7.__defineGetter__;
FuzzerInjectionPoint(14);
            return f0;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v10;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();