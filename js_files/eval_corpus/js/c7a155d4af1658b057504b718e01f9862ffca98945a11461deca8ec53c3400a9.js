
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
        const v8 = (v6 !== a3) >= v6;
FuzzerInjectionPoint(4);
        try { a5(65536, v8); } catch (e) {}
FuzzerInjectionPoint(5);
        const v10 = ("55855").repeat();
FuzzerInjectionPoint(6);
        v10.slice(v10);
FuzzerInjectionPoint(7);
        function f12() {
FuzzerInjectionPoint(8);
            return v8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);