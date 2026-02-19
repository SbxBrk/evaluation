
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let i3 = 15, i4 = 0;

        (() => {
FuzzerInjectionPoint(4);
            const v5 = i4 % i4;
FuzzerInjectionPoint(5);
            i3 !== i3;
FuzzerInjectionPoint(6);
            return v5;
FuzzerInjectionPoint(7);
        })();

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    for (const v12 in "2") {
FuzzerInjectionPoint(11);
        try {
FuzzerInjectionPoint(12);
        const t0 = "MIN_VALUE";
FuzzerInjectionPoint(13);
        t0();
FuzzerInjectionPoint(14);
        } catch (e) {}
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
function f18() {
FuzzerInjectionPoint(22);
}