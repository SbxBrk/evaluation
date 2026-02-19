
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
new Uint32Array(1024);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    class C7 {

    }
FuzzerInjectionPoint(6);
    try { C7.call(); } catch (e) {}
FuzzerInjectionPoint(7);
    (`4294967295${647512162n}1073741824`)[28]?.split;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
f6();