
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function* f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    for (let i8 = 0, i9 = 10;

        (() => {
FuzzerInjectionPoint(7);
            const v10 = i8 < i9;
FuzzerInjectionPoint(8);
            v10 && v10;
FuzzerInjectionPoint(9);
            return v10;
FuzzerInjectionPoint(10);
        })();

        ) {
FuzzerInjectionPoint(12);
        const v16 = /Z()D{z}?/mdi;
FuzzerInjectionPoint(13);
        const v17 = /gp1vn/mdsgy;
FuzzerInjectionPoint(14);
        new v16(v16, v17, ...[0.2385634278576284,3.0,9.333112763948677,-Infinity], v17);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    yield* F0;
FuzzerInjectionPoint(17);
    return a4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v20 = f2();
FuzzerInjectionPoint(20);
const v21 = f2();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(22);
f2(v21, F0, v20);