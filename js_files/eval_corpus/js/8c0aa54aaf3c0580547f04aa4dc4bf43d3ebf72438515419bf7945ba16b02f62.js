
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = /abc?/musg;
FuzzerInjectionPoint(4);
    const v6 = /W/dsgi;
FuzzerInjectionPoint(5);
    v6.e = v6;
FuzzerInjectionPoint(6);
    function f7(a8, a9) {
FuzzerInjectionPoint(7);
        eval(a8.e);
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(v6);
FuzzerInjectionPoint(11);
    const v14 = v5.__proto__;
FuzzerInjectionPoint(12);
    function f15() {
FuzzerInjectionPoint(13);
        return v0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    Object.defineProperty(v14, "e", { configurable: true, enumerable: true, get: f15 });
FuzzerInjectionPoint(16);
    return f7(v14);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);