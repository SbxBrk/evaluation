
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        ["-10","-10"];
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            return -0.0 != -0.0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f7();
FuzzerInjectionPoint(8);
        f7();
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    class C16 {

    }
FuzzerInjectionPoint(13);
    function f17(a18) {
FuzzerInjectionPoint(14);
        this.Map.set;
FuzzerInjectionPoint(15);
        const v22 = this.console;
FuzzerInjectionPoint(16);
        v22.groupEnd();
FuzzerInjectionPoint(17);
        let v24;
FuzzerInjectionPoint(18);
        try { v24 = v22.context(this); } catch (e) {}
FuzzerInjectionPoint(19);
        const v25 = v24.profile(C16);
FuzzerInjectionPoint(20);
        try { v24.count(v25); } catch (e) {}
FuzzerInjectionPoint(21);
        return a18;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f17();
FuzzerInjectionPoint(24);
    const v28 = Math.fround(5429);
FuzzerInjectionPoint(25);
    v28 + v28;
FuzzerInjectionPoint(26);
    const v30 = Math.exp(-268435456);
FuzzerInjectionPoint(27);
    v30 & v30;
FuzzerInjectionPoint(28);
    return "-10";
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f1();
FuzzerInjectionPoint(31);
f1();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(33);
f1();