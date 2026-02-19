
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-14,1073741824,-6,-9007199254740991,-296689230,1073741824];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let i7 = 0, i8 = 4294967296;

        (() => {
FuzzerInjectionPoint(5);
            let v9 = i8 % i8;
FuzzerInjectionPoint(6);
            v9++;
FuzzerInjectionPoint(7);
            v9 >> v0;
FuzzerInjectionPoint(8);
            return i7;
FuzzerInjectionPoint(9);
        })();

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = f1(f1, v0, f1);
FuzzerInjectionPoint(15);
f1(v16, v0, v16);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(f1, v0, v16);