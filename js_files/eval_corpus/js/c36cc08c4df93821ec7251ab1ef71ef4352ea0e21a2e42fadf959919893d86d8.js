
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = {

        valueOf(a4) {
FuzzerInjectionPoint(7);
            return a4;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(11);
        const v7 = /Aa|bc/mdi;
FuzzerInjectionPoint(12);
        v7.constructor = f1;
FuzzerInjectionPoint(13);
        const v8 = v7.constructor;
FuzzerInjectionPoint(14);
        v8.$4 = v8;
FuzzerInjectionPoint(15);
        class C10 extends WeakMap {

        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0.call();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();