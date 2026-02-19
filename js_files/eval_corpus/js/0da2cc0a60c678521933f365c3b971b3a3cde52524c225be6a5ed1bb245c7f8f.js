
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9007199254740992;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    ("toString").normalize();
FuzzerInjectionPoint(7);
    v0--;
FuzzerInjectionPoint(8);
    function f8() {
FuzzerInjectionPoint(9);
        return __proto__;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f8();
FuzzerInjectionPoint(12);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(13);
        const t12 = "1073741823";
FuzzerInjectionPoint(14);
        delete t12.length;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f10("toString", f1, v0);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);