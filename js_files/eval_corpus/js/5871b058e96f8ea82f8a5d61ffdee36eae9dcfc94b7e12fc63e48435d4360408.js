
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        a3 >>> a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f2.e = f2;
FuzzerInjectionPoint(6);
    const v5 = f2();
FuzzerInjectionPoint(7);
    v5 >>> v5;
FuzzerInjectionPoint(8);
    return __proto__;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f1.prototype;
FuzzerInjectionPoint(11);
v7.constructor(v7, v7, v7, v7);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);