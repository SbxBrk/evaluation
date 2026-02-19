
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        f3 * 23588;
FuzzerInjectionPoint(7);
        function f11(a12, a13) {
FuzzerInjectionPoint(8);
            return Int8Array;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v14 = f11();
FuzzerInjectionPoint(11);
        function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(12);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
            this(v14);
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        Int8Array % -4294967295;
FuzzerInjectionPoint(16);
        return 23588;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const t17 = "1073741823";
FuzzerInjectionPoint(19);
    delete t17.length;
FuzzerInjectionPoint(20);
    f5();
FuzzerInjectionPoint(21);
    return -4294967295;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);