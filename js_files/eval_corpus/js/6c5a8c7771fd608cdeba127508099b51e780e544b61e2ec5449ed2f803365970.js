
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(3);
            -1223267581 ^ -1223267581;
FuzzerInjectionPoint(4);
            return [0, -1223267581];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            i7++;
FuzzerInjectionPoint(8);
            i7--;
FuzzerInjectionPoint(9);
            const v11 = i8 % i7;
FuzzerInjectionPoint(10);
            const v12 = [12,64,-4294967295,0];
FuzzerInjectionPoint(11);
            try { v12.every(); } catch (e) {}
FuzzerInjectionPoint(12);
            return v11 / i7;
FuzzerInjectionPoint(13);
        })();

        ) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return a1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0, f0, f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();