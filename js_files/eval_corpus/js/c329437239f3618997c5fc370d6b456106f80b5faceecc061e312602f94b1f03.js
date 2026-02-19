
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let [i12, i13] = (() => {
FuzzerInjectionPoint(3);
            class C3 {

            }
FuzzerInjectionPoint(5);
            C3.length = C3;
FuzzerInjectionPoint(6);
            function f4(a5) {
FuzzerInjectionPoint(7);
                a5--;
FuzzerInjectionPoint(8);
                return { f: a5 };
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            try { f4(0); } catch (e) {}
FuzzerInjectionPoint(11);
            try { f4(1410); } catch (e) {}
FuzzerInjectionPoint(12);
            f4();
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
            return [0, 10];
FuzzerInjectionPoint(15);
        })();

        i12;

        ) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return 1410;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();