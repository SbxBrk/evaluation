
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-13,-1024,7,-9007199254740991,256];
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    v0.h = a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = new F1(v0, F1);
FuzzerInjectionPoint(7);
v5.e = v0;
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(10);
        function f8() {
FuzzerInjectionPoint(11);
            typeof v5.e;
FuzzerInjectionPoint(12);
            return v5;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f8();
FuzzerInjectionPoint(15);
        %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return v5;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);