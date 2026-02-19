
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1e-15,858002.2275841516,-987.715084960396];
FuzzerInjectionPoint(2);
let v1 = 3034;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    for (let v4 in {}) {
FuzzerInjectionPoint(5);
        [v4,v1,v4,v4] = v0;
FuzzerInjectionPoint(6);
        const v5 = {};
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);