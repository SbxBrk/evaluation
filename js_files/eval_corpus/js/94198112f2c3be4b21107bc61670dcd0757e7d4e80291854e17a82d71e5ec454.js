
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(3);
            const v3 = {};
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            function F7(a9, a10) {
FuzzerInjectionPoint(8);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return i6;
FuzzerInjectionPoint(11);
        })();

        i5++, i6--) {
FuzzerInjectionPoint(13);
        9007199254740990n in [3,2147483648,1073741824,8471,-579631482,12,10,0,-5];
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0(f0());
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();