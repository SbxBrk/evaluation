
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
        v9++;
FuzzerInjectionPoint(8);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        let [v15] = v1;
FuzzerInjectionPoint(11);
        v15 ?? v15;
FuzzerInjectionPoint(12);
        [/(aT)/mudgiy];
FuzzerInjectionPoint(13);
        const v20 = { arguments: F2, type: "function" };
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);