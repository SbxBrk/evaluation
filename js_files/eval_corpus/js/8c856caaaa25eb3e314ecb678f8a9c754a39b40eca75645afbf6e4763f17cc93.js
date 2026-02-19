
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    for (let [i11, i12] = (() => {
FuzzerInjectionPoint(6);
            const v7 = {};
FuzzerInjectionPoint(7);
            v7.f = F0;
FuzzerInjectionPoint(8);
            const v8 = {};
FuzzerInjectionPoint(9);
            const t2 = 0;
FuzzerInjectionPoint(10);
            t2.f = F0;
FuzzerInjectionPoint(11);
            v8.h = f5;
FuzzerInjectionPoint(12);
            const v9 = {};
FuzzerInjectionPoint(13);
            v9.f = f5;
FuzzerInjectionPoint(14);
            v9.b = f5;
FuzzerInjectionPoint(15);
            v7.h = 0;
FuzzerInjectionPoint(16);
            const v10 = {};
FuzzerInjectionPoint(17);
            v10.f = F0;
FuzzerInjectionPoint(18);
            v10.b = f5;
FuzzerInjectionPoint(19);
            v10.c = 0;
FuzzerInjectionPoint(20);
            return [6, 0];
FuzzerInjectionPoint(21);
        })();

        (() => {
FuzzerInjectionPoint(23);
            const v13 = i11 % i12;
FuzzerInjectionPoint(24);
            i11 !== v13;
FuzzerInjectionPoint(25);
            return v13;
FuzzerInjectionPoint(26);
        })();

        ) {
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f5();
FuzzerInjectionPoint(31);
f5();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(33);
f5();