
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -65536;
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = -2.0;
FuzzerInjectionPoint(6);
let v6 = delete t4.g;
FuzzerInjectionPoint(7);
const v7 = v6.__proto__;
FuzzerInjectionPoint(8);
v7[v7] = v7;
FuzzerInjectionPoint(9);
({"a":v0,"d":F1,...v6} = v7);
FuzzerInjectionPoint(10);