
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        for (let [i6, i7] = (() => {
FuzzerInjectionPoint(4);
                0 != 0;
FuzzerInjectionPoint(5);
                return [0, 10];
FuzzerInjectionPoint(6);
            })();

            (() => {
FuzzerInjectionPoint(8);
                let v8 = i7 % i7;
FuzzerInjectionPoint(9);
                v8--;
FuzzerInjectionPoint(10);
                return i6;
FuzzerInjectionPoint(11);
            })();

            ) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return a2;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f1();
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(19);
        function f16() {
FuzzerInjectionPoint(20);
            return f16;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        const v17 = f16.__lookupSetter__;
FuzzerInjectionPoint(23);
        try { v17(); } catch (e) {}
FuzzerInjectionPoint(24);
        v15 + v15;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    return f1;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f0.apply();
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(31);
f0();