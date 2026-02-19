
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

        constructor(a3) {
FuzzerInjectionPoint(4);
            Object.defineProperty(this, "p26", { set: C1 });
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    (`4294967295${647512162n}1073741824`)[28];
FuzzerInjectionPoint(8);
    return 647512162n;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();