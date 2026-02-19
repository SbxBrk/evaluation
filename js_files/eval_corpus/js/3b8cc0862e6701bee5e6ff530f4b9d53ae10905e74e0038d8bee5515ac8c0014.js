
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    f0 === null ? f0 : null;
FuzzerInjectionPoint(3);
    const v7 = new BigUint64Array(2098, 2098, 2098);
FuzzerInjectionPoint(4);
    const v8 = new Uint8Array();
FuzzerInjectionPoint(5);
    function f9(a10) {
FuzzerInjectionPoint(6);
        const v14 = {

            65537: v7,

            [2098](a12) {
FuzzerInjectionPoint(9);
                v8.slice(a12, a12);
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return v14;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();