
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-575935.947790924,-479150.0767148038,-1000000000000.0,0.0];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        for (const v7 in "function") {
FuzzerInjectionPoint(5);
            v7.substr();
FuzzerInjectionPoint(6);
            /abc?/musg;
FuzzerInjectionPoint(7);
            function f12(a13, a14) {
FuzzerInjectionPoint(8);
                const v15 = ("0").__proto__;
FuzzerInjectionPoint(9);
                try { v15(); } catch (e) {}
FuzzerInjectionPoint(10);
                "string" + v15;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f12();
FuzzerInjectionPoint(13);
            -9007199254740992 & -9007199254740992;
FuzzerInjectionPoint(14);
            [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return a6;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const t17 = f5(f5);
FuzzerInjectionPoint(19);
    t17();
FuzzerInjectionPoint(20);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);