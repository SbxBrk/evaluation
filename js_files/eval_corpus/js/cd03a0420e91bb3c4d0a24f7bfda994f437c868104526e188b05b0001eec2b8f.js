
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        new Proxy(f2, {});
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f2.e = f2;
FuzzerInjectionPoint(6);
    const v7 = f2(__proto__);
FuzzerInjectionPoint(7);
    v7 >>> v7;
FuzzerInjectionPoint(8);
    return __proto__;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1.prototype.constructor();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);