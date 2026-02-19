
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.3115965279561149e+308,-2.0,-4.0,Infinity];
FuzzerInjectionPoint(2);
let v1 = -65536;
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
let v6 = -2.0;
FuzzerInjectionPoint(7);
const v7 = v6.__proto__;
FuzzerInjectionPoint(8);
v7.a = v0;
FuzzerInjectionPoint(9);
({"a":v1,"d":F2,...v6} = v7);
FuzzerInjectionPoint(10);