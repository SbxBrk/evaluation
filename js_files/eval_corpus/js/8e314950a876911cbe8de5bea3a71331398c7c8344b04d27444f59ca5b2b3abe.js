
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol.toPrimitive;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        v3[v4];
FuzzerInjectionPoint(6);
        for (let i7 = 0; i7 < 7; i7++) {
FuzzerInjectionPoint(7);
            const v14 = Symbol.iterator;
FuzzerInjectionPoint(8);
            const v16 = {

                [v14]() {
FuzzerInjectionPoint(10);
                },

            };
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();