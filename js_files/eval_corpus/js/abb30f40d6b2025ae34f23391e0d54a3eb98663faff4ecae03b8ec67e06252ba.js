
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5329,41842,-4096,257,-9007199254740990,-23378,-29248];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    ([9007199254740992,2103158854,6,9,8,512,-8,7]).toString();
FuzzerInjectionPoint(4);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
        let [,v7,v8,v9] = [536870912,4];
FuzzerInjectionPoint(6);
        a2[8] &= v9;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(f1);
FuzzerInjectionPoint(11);
f1(v0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(f1);
FuzzerInjectionPoint(14);