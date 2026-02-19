
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i6 = 0, i7 = 4294967296;

        (() => {
FuzzerInjectionPoint(4);
            const v8 = i7 % i7;
FuzzerInjectionPoint(5);
            v8 >> v8;
FuzzerInjectionPoint(6);
            return i6;
FuzzerInjectionPoint(7);
        })();

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    class C14 {

    }
FuzzerInjectionPoint(12);
    C14 & 0;
FuzzerInjectionPoint(13);
    return a1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0(v17, f0, v17);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();